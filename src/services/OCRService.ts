// OCRService.ts - Cloudflare Workers AI OCR Processing
// Extracts structured student records using Qwen vision model
import { Env } from '../types';

export interface StudentRecord {
  firstName: string;
  lastName: string;
}

export class OCRService {
  private env: Env;

  constructor(env: Env) {
    this.env = env;
  }

  /**
   * Main function: process image and extract structured student records
   */
  async processStudentList(imageData: string): Promise<StudentRecord[]> {
    try {
      const base64Data = imageData.includes(',') ? imageData.split(',')[1] : imageData;
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const response = await this.env.AI.run('@cf/qwen/qwq-32b', {
        image: Array.from(bytes),
        prompt:
          'You are an OCR system. Extract student records from the image. ' +
          'Each student’s full name appears as "LastName FirstName" (last name first). ' +
          'Return ONLY a JSON array of objects with EXACTLY these fields: firstName, lastName. ' +
          'DO NOT OUTPUT ANYTHING ELSE — NO EXPLANATIONS, NO TEXT BEFORE OR AFTER JSON. ' +
          'Example: [{"firstName":"John","lastName":"Doe"}]',
      });

      // 🔍 Only console: raw AI response
      console.log('Raw AI response:', JSON.stringify(response, null, 2));

      // @ts-ignore
      const rawText = response?.choices?.[0]?.text?.trim() || '';
      const cleanedJson = this.extractJson(rawText);
      const parsed = JSON.parse(cleanedJson);

      if (Array.isArray(parsed)) {
        return parsed.map(item => this.validateStudentRecord(item));
      }
      return [];
    } catch (error) {
      console.error('OCR processing failed:', error);
      return [];
    }
  }

  /**
   * Extracts the first balanced JSON array from model output
   */
  private extractJson(text: string): string {
    const start = text.match(/\[/)?.index;
    if (start === undefined) throw new Error('No JSON array found');

    let depth = 0;
    let end = -1;
    const chars = text.split('');
    for (let i = start; i < chars.length; i++) {
      if (chars[i] === '[') depth++;
      else if (chars[i] === ']') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }

    if (end === -1) throw new Error('Unbalanced JSON brackets');
    return text.slice(start, end + 1);
  }

  /**
   * Validates and sanitizes a single student record
   */
  private validateStudentRecord(item: any): StudentRecord {
    if (typeof item !== 'object' || item === null) {
      return { firstName: '', lastName: '' };
    }

    return {
      firstName: typeof item.firstName === 'string' ? item.firstName.trim() : '',
      lastName: typeof item.lastName === 'string' ? item.lastName.trim() : '',
    };
  }
}