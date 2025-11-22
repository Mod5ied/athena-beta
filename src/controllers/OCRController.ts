// OCRController.ts - Handles OCR endpoints for SchoolPilot
// Student data extraction from images using LLaVA

import { Context } from 'hono';
import { Env } from '../types';
import { OCRService, StudentRecord } from '../services/OCRService';
import { createSuccessResponse, createErrorResponse } from '../utils/errors';

export class OCRController {
  private ocrService: OCRService;

  constructor(ocrService: OCRService) {
    this.ocrService = ocrService;
  }

  /**
   * Process student list from image (base64)
   * POST /api/v1/ocr/student-list
   */
  async processStudentList(c: Context<{ Bindings: Env }>) {
    console.log('🚀 OCRController.processStudentList() started');
    
    try {
      console.log('📥 Parsing request body...');
      const body = await c.req.json();
      console.log('📊 Request body keys:', Object.keys(body || {}));
      console.log('📊 Body image field exists:', !!body?.image);
      console.log('📊 Body image type:', typeof body?.image);
      console.log('📊 Body image length:', body?.image?.length || 0);

      if (!body.image) {
        console.error('❌ No image data provided in request');
        return c.json(createErrorResponse('Image data (base64) is required'), 400);
      }

      console.log('🔄 Calling OCRService.processStudentList...');
      // Directly returns StudentRecord[]
      const students: StudentRecord[] = await this.ocrService.processStudentList(body.image);

      console.log('✅ OCRService.processStudentList completed');
      console.log('📊 Students extracted:', students.length);
      console.log('📊 Student records:', JSON.stringify(students, null, 2));

      const response = createSuccessResponse(
        {
          students,
          total: students.length,
          processedAt: new Date().toISOString(),
        },
        `Successfully extracted ${students.length} student records`
      );
      
      console.log('📤 Sending success response');
      console.log('📊 Response:', JSON.stringify(response, null, 2));
      
      return c.json(response);
    } catch (error) {
      console.error('❌ OCR student list processing error in controller:', error);
      console.error('❌ Error name:', error instanceof Error ? error.name : 'Unknown');
      console.error('❌ Error message:', error instanceof Error ? error.message : String(error));
      console.error('❌ Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      
      const errorResponse = createErrorResponse('Failed to process student list image');
      console.log('📤 Sending error response:', errorResponse);
      
      return c.json(errorResponse, 500);
    }
  }
}