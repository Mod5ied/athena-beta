// Firebase REST client (adapted from Athena) for Athena-Beta.
// Simplified for single-teacher Nigerian grading system.

import { SignJWT, importPKCS8 } from 'jose';

interface TokenCache { token: string; expiresAt: number; }

const tokenRefreshLocks = new Map<string, Promise<string>>();

export class FirebaseRestClient {
  private projectId: string;
  private clientEmail: string;
  private privateKey: string;
  private env: any;
  private tokenCacheKey: string;
  private requestTimeout = 10000; // ms

  constructor(env: any) {
    if (!env.FIREBASE_PROJECT_ID || !env.FIREBASE_CLIENT_EMAIL || !env.FIREBASE_PRIVATE_KEY) {
      throw new Error('Missing required Firebase environment variables');
    }
    this.projectId = env.FIREBASE_PROJECT_ID;
    this.clientEmail = env.FIREBASE_CLIENT_EMAIL;
    this.privateKey = env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n');
    this.env = env;
    this.tokenCacheKey = `firebase_token:${this.projectId}:${this.clientEmail.replace(/[^a-zA-Z0-9]/g, '_')}`;
  }

  getProjectId(): string {
    return this.projectId;
  }

  private async getAccessToken(): Promise<string> {
    const lockKey = `token_refresh:${this.tokenCacheKey}`;
    if (tokenRefreshLocks.has(lockKey)) {
      return tokenRefreshLocks.get(lockKey)!;
    }
    const promise = this._refreshAccessToken();
    tokenRefreshLocks.set(lockKey, promise);
    try { return await promise; } finally { tokenRefreshLocks.delete(lockKey); }
  }

  private async _refreshAccessToken(): Promise<string> {
    try {
      const cached = await this.env.FIREBASE_TOKEN_CACHE?.get(this.tokenCacheKey);
      if (cached) {
        const parsed: TokenCache = JSON.parse(cached);
        if (parsed.expiresAt > Date.now()/1000 + 300) return parsed.token;
      }
      if (!this.privateKey.startsWith('-----BEGIN PRIVATE KEY-----')) {
        throw new Error('Invalid private key format');
      }
      const now = Math.floor(Date.now()/1000);
      const jwt = await new SignJWT({
        scope: 'https://www.googleapis.com/auth/datastore',
        aud: 'https://oauth2.googleapis.com/token'
      })
        .setProtectedHeader({ alg: 'RS256' })
        .setIssuer(this.clientEmail)
        .setSubject(this.clientEmail)
        .setAudience('https://oauth2.googleapis.com/token')
        .setIssuedAt()
        .setExpirationTime(now + 3600)
        .sign(await importPKCS8(this.privateKey, 'RS256'));

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);
      try {
        const resp = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
            assertion: jwt
          }),
          signal: controller.signal
        });
        if (!resp.ok) {
          const data: any = await resp.json().catch(() => ({}));
          throw new Error(`Token exchange failed: ${data.error_description || resp.status}`);
        }
        const data: any = await resp.json();
        const expiresAt = now + 3600;
        await this.env.FIREBASE_TOKEN_CACHE?.put(this.tokenCacheKey, JSON.stringify({ token: data.access_token, expiresAt }), { expirationTtl: 3600 });
        return data.access_token;
      } finally {
        clearTimeout(timeoutId);
      }
    } catch (err: any) {
      throw new Error(`Authentication failed: ${err.message}`);
    }
  }

  private async firestoreRequest(method: string, path: string, data?: any): Promise<Response> {
    const token = await this.getAccessToken();
    const cleanPath = path.replace(/^\//g, '');
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents/${cleanPath}`;
    
    // Optimize connection handling
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);
    
    try {
      const response = await fetch(url, {
        method,
        headers: { 
          Authorization: `Bearer ${token}`, 
          'Content-Type': 'application/json',
          // Enable connection pooling optimization
          'Keep-Alive': 'timeout=30, max=1000'
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        // Prevent Cloudflare from caching API requests
        cf: { cacheEverything: false }
      });
      
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Firestore ${response.status}: ${text}`);
      }
      
      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async createDocument(collection: string, data: object, docId?: string): Promise<any> {
    const clean = collection.startsWith('/') ? collection.slice(1) : collection;
    const path = docId ? `${clean}?documentId=${docId}` : clean;
    const res = await this.firestoreRequest('POST', path, { fields: this.mapToFirestoreFields(data) });
    return res.json();
  }

  async listDocuments(collection: string): Promise<any[]> {
    const res = await this.firestoreRequest('GET', collection);
    const json: any = await res.json();
    return json.documents || [];
  }

  async listDocumentsWithPagination(collection: string, limit: number = 50, cursor?: string): Promise<{
    documents: any[],
    nextPageCursor?: string
  }> {
    const clean = collection.replace(/^\//g, '');
    let query: any = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }],
        limit: limit
      }
    };
    
    if (cursor) {
      query.structuredQuery.startAt = { 
        values: [{ referenceValue: `projects/${this.projectId}/databases/(default)/documents/${clean}/${cursor}` }]
      };
    }
    
    const results = await this.runQuery(query);
    const documents = results.filter(r => r.document).map(r => r.document);
    
    return {
      documents,
      nextPageCursor: documents.length === limit ? documents[documents.length - 1].name.split('/').pop() : undefined
    };
  }

  async deleteDocument(collection: string, docId: string): Promise<void> {
    await this.firestoreRequest('DELETE', `${collection}/${docId}`);
  }

  async getDocument(collection: string, docId: string): Promise<any> {
    const res = await this.firestoreRequest('GET', `${collection}/${docId}`);
    return res.json();
  }

  async getDocumentWithFields(collection: string, docId: string, fields?: string[]): Promise<any> {
    const queryParams = fields ? `?mask.fieldPaths=${fields.join('&mask.fieldPaths=')}` : '';
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents/${collection}/${docId}${queryParams}`;
    
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    
    return response.json();
  }

  async updateDocument(collection: string, docId: string, data: any): Promise<any> {
    const clean = collection.startsWith('/') ? collection.slice(1) : collection;
    const mask = Object.keys(data).map(f => `updateMask.fieldPaths=${f}`).join('&');
    const path = `${clean}/${docId}?${mask}`;
    const res = await this.firestoreRequest('PATCH', path, { fields: this.mapToFirestoreFields(data) });
    return res.json();
  }

  async batchWrite(writes: Array<{ 
    update?: { name: string, fields: any }, 
    delete?: { name: string } 
  }>): Promise<void> {
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:batchWrite`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        Authorization: `Bearer ${token}`, 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({ writes })
    });
    
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Batch write failed: ${response.status} ${text}`);
    }
  }

  async queryByField(collection: string, field: string, value: string): Promise<any[]> {
    const clean = collection.startsWith('/') ? collection.slice(1) : collection;
    const body = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: value } } }
      }
    };
    
    // Use direct URL for runQuery to avoid path duplication
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    
    const arr: any = await response.json();
    return arr.filter((r: any) => r.document).map((r: any) => r.document);
  }

  async runQuery(query: any): Promise<any[]> {
    // Use direct URL for runQuery to avoid path duplication
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(query)
    });
    
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    
    const arr: any = await response.json();
    return arr.filter((r: any) => r.document);
  }

  // Helper method for complex queries with multiple filters
  async queryWithFilters(collection: string, filters: Array<{field: string, op: string, value: any}>): Promise<any[]> {
    const clean = collection.startsWith('/') ? collection.slice(1) : collection;
    
    let whereClause;
    if (filters.length === 1) {
      const filter = filters[0];
      whereClause = {
        fieldFilter: {
          field: { fieldPath: filter.field },
          op: filter.op,
          value: this.mapValueToFirestore(filter.value)
        }
      };
    } else if (filters.length > 1) {
      whereClause = {
        compositeFilter: {
          op: 'AND',
          filters: filters.map(filter => ({
            fieldFilter: {
              field: { fieldPath: filter.field },
              op: filter.op,
              value: this.mapValueToFirestore(filter.value)
            }
          }))
        }
      };
    }

    const body = {
      structuredQuery: {
        from: [{ collectionId: clean }],
        where: whereClause
      }
    };

    // Use special path for runQuery - don't go through firestoreRequest to avoid path duplication
    const token = await this.getAccessToken();
    const url = `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents:runQuery`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Firestore ${response.status}: ${text}`);
    }
    
    const arr: any = await response.json();
    return arr.filter((r: any) => r.document).map((r: any) => r.document);
  }

  private mapValueToFirestore(value: any): any {
    if (value === null) return { nullValue: null };
    if (typeof value === 'string') return { stringValue: value };
    if (typeof value === 'number') return { doubleValue: value };
    if (typeof value === 'boolean') return { booleanValue: value };
    if (Array.isArray(value)) return { arrayValue: { values: value.map(v => this.mapValueToFirestore(v)) } };
    if (typeof value === 'object') return { mapValue: { fields: this.mapToFirestoreFields(value) } };
    return { stringValue: String(value) };
  }

  mapToFirestoreFields(data: any): Record<string, any> {
    const fields: Record<string, any> = {};
    for (const [key, value] of Object.entries(data)) {
      fields[key] = this.mapValueToFirestore(value);
    }
    return fields;
  }

  // Helper method to extract document data from Firestore response
  extractDocumentData(doc: any): any {
    if (!doc.fields) return {};
    
    const data: any = {};
    for (const [key, value] of Object.entries(doc.fields)) {
      data[key] = this.extractFirestoreValue(value);
    }
    
    // Add document ID if available
    if (doc.name) {
      const pathParts = doc.name.split('/');
      data.id = pathParts[pathParts.length - 1];
    }
    
    return data;
  }

  private extractFirestoreValue(value: any): any {
    if (value.stringValue !== undefined) return value.stringValue;
    if (value.doubleValue !== undefined) return value.doubleValue;
    if (value.integerValue !== undefined) return parseInt(value.integerValue);
    if (value.booleanValue !== undefined) return value.booleanValue;
    if (value.nullValue !== undefined) return null;
    if (value.arrayValue) return value.arrayValue.values?.map((v: any) => this.extractFirestoreValue(v)) || [];
    if (value.mapValue) {
      const obj: any = {};
      for (const [k, v] of Object.entries(value.mapValue.fields || {})) {
        obj[k] = this.extractFirestoreValue(v);
      }
      return obj;
    }
    return value;
  }
}