// compression.ts - JSON Response Compression Middleware for Cloudflare Workers
import { Context, Next } from 'hono';

/**
 * Utility function to compress JSON by removing whitespace
 */
export function compressJSON(obj: any): string {
  // Use JSON.stringify without spaces to minimize payload
  return JSON.stringify(obj);
}

/**
 * Middleware to compress JSON responses by removing whitespace
 * This reduces payload size significantly for large JSON responses
 * 
 * Works by intercepting the response after controllers finish
 */
export const compressionMiddleware = async (c: Context, next: Next) => {
  await next();
  
  // Only process JSON responses
  const contentType = c.res.headers.get('Content-Type');
  if (contentType && contentType.indexOf('application/json') !== -1) {
    try {
      // Get the response body
      const originalBody = await c.res.text();
      
      // Parse and re-stringify to remove whitespace
      const parsedBody = JSON.parse(originalBody);
      const compressedBody = compressJSON(parsedBody);
      
      // Create new response with compressed JSON
      const headers = new Headers(c.res.headers);
      headers.set('Content-Type', 'application/json; charset=utf-8');
      headers.set('X-JSON-Compressed', 'whitespace-removed');
      
      // Replace the response
      c.res = new Response(compressedBody, {
        status: c.res.status,
        headers: headers
      });
    } catch (error) {
      // If parsing fails, leave response unchanged
      console.warn('Failed to compress JSON response:', error);
    }
  }
};

/**
 * Alternative: Middleware specifically for reports endpoints
 * Use this if you only want to compress specific endpoints
 */
export const reportsCompressionMiddleware = async (c: Context, next: Next) => {
  await next();
  
  // Only apply to reports endpoints
  if (c.req.path.indexOf('/api/v1/reports/') !== -1) {
    const contentType = c.res.headers.get('Content-Type');
    if (contentType && contentType.indexOf('application/json') !== -1) {
      try {
        const originalBody = await c.res.text();
        const parsedBody = JSON.parse(originalBody);
        const compressedBody = compressJSON(parsedBody);
        
        const headers = new Headers(c.res.headers);
        headers.set('Content-Type', 'application/json; charset=utf-8');
        headers.set('X-JSON-Compressed', 'reports-optimized');
        
        c.res = new Response(compressedBody, {
          status: c.res.status,
          headers: headers
        });
      } catch (error) {
        console.warn('Failed to compress reports JSON response:', error);
      }
    }
  }
};

/**
 * Utility to calculate compression savings
 */
export function calculateCompressionSavings(original: string, compressed: string): {
  originalSize: number;
  compressedSize: number;
  savings: number;
  savingsPercentage: number;
} {
  const originalSize = new TextEncoder().encode(original).length;
  const compressedSize = new TextEncoder().encode(compressed).length;
  const savings = originalSize - compressedSize;
  const savingsPercentage = Math.round((savings / originalSize) * 100);
  
  return {
    originalSize,
    compressedSize,
    savings,
    savingsPercentage
  };
}