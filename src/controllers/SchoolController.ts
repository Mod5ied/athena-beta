// SchoolController.ts - School Management for Multi-Tenancy
// SchoolPilot Athena-Beta - Nigerian Grading System

import { Context } from 'hono';
import { DatabaseService } from '../services/DatabaseService';
import { 
  School, 
  SchoolType, 
  SchoolStatus, 
  CreateSchoolRequest,
  APIResponse,
  Env 
} from '../types';
import { createSuccessResponse, createErrorResponse } from '../utils/errors';
import { 
  validateCreateSchoolRequest, 
  validateSchoolUpdateRequest, 
  validateTermStartDateRequest 
} from '../utils/validation';
import { v7 as uuidv7 } from 'uuid';

export class SchoolController {
  private dbService: DatabaseService;

  constructor(dbService: DatabaseService) {
    this.dbService = dbService;
  }

  // Health check endpoint
  async healthCheck(c: Context<{ Bindings: Env }>): Promise<Response> {
    return c.json(createSuccessResponse({
      controller: 'SchoolController',
      status: 'healthy',
      timestamp: Date.now()
    }, 'School controller is healthy'));
  }

  // Get all schools
  async getAllSchools(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const schools = await this.dbService.getAllSchools();
      
      // Return only essential fields for dropdown usage
      const slimSchools = schools.map(school => ({
        id: school.id,
        name: school.name,
        tenantId: school.tenantId,
        status: school.status
      }));
      
      return c.json(createSuccessResponse({
        totalSchools: slimSchools.length,
        schools: slimSchools
      }, 'Schools retrieved successfully'));
    } catch (error: any) {
      return c.json(createErrorResponse(
        'Failed to retrieve schools',
        'RETRIEVAL_ERROR'
      ), 500);
    }
  }

  // Get school by ID
  async getSchool(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const id = c.req.param('id');
      
      if (!id) {
        return c.json(createErrorResponse(
          'School ID is required',
          'MISSING_PARAMETER'
        ), 400);
      }

      const school = await this.dbService.getSchoolById(id);
      
      if (!school) {
        return c.json(createErrorResponse(
          'School not found',
          'NOT_FOUND'
        ), 404);
      }

      return c.json(createSuccessResponse(
        school,
        'School retrieved successfully'
      ));
    } catch (error: any) {
      return c.json(createErrorResponse(
        'Failed to retrieve school',
        'RETRIEVAL_ERROR'
      ), 500);
    }
  }

  // Create new school
  async createSchool(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const request: CreateSchoolRequest = await c.req.json();
      
      // Validate request using centralized validation
      const validation = validateCreateSchoolRequest(request);
      if (!validation.valid) {
        const errorMessages = validation.errors.map(err => `${err.field}: ${err.message}`).join('; ');
        return c.json(createErrorResponse(
          errorMessages,
          'VALIDATION_ERROR'
        ), 400);
      }

      // Check if school name already exists
      const existingSchool = await this.dbService.getSchoolByName(request.name);
      if (existingSchool) {
        return c.json(createErrorResponse(
          'A school with this name already exists',
          'DUPLICATE_SCHOOL'
        ), 409);
      }

      const now = new Date().toISOString();
      const schoolId = uuidv7();
      const tenantId = uuidv7(); // Generate unique tenant ID

      const school: School = {
        id: schoolId,
        tenantId,
        name: request.name,
        schoolHead: request.schoolHead,
        type: request.type,
        status: SchoolStatus.ONBOARDED, // Auto-approve for demo
        contact: {
          email: request.contact.email,
          phone: request.contact.phone,
          website: request.contact.website || undefined,
          address: {
            street: request.contact.address.street,
            city: request.contact.address.city,
            state: request.contact.address.state,
            country: request.contact.address.country || 'Nigeria',
            postalCode: request.contact.address.postalCode
          }
        },
        configuration: {
          academicYear: {
            start: request.configuration?.academicYear?.start || '09-01',
            end: request.configuration?.academicYear?.end || '06-30'
          },
          timezone: request.configuration?.timezone || 'Africa/Lagos',
          currency: request.configuration?.currency || 'NGN',
          language: request.configuration?.language || ['English']
        },
        createdAt: now
      };

      const createdSchool = await this.dbService.createSchool(school);

      // Return simplified response for school creation
      return c.json({
        success: true,
        message: 'School created successfully',
        timestamp: new Date().toISOString()
      }, 201);
    } catch (error: any) {
      console.error('Error creating school:', error);
      return c.json(createErrorResponse(
        'Failed to create school',
        'CREATION_ERROR'
      ), 500);
    }
  }

  // Update school
  async updateSchool(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const id = c.req.param('id');
      const updates = await c.req.json();
      
      if (!id) {
        return c.json(createErrorResponse(
          'School ID is required',
          'MISSING_PARAMETER'
        ), 400);
      }

      // Validate update request using centralized validation
      const validation = validateSchoolUpdateRequest(updates);
      if (!validation.valid) {
        const errorMessages = validation.errors.map(err => `${err.field}: ${err.message}`).join('; ');
        return c.json(createErrorResponse(
          errorMessages,
          'VALIDATION_ERROR'
        ), 400);
      }

      const existingSchool = await this.dbService.getSchoolById(id);
      if (!existingSchool) {
        return c.json(createErrorResponse(
          'School not found',
          'NOT_FOUND'
        ), 404);
      }

      // Check if new name conflicts with existing schools
      if (updates.name && updates.name !== existingSchool.name) {
        const nameExists = await this.dbService.getSchoolByName(updates.name);
        if (nameExists) {
          return c.json(createErrorResponse(
            'A school with this name already exists',
            'DUPLICATE_SCHOOL'
          ), 409);
        }
      }

      updates.updatedAt = new Date().toISOString();
      const updatedSchool = await this.dbService.updateSchool(id, updates);

      return c.json(createSuccessResponse(
        updatedSchool,
        'School updated successfully'
      ));
    } catch (error: any) {
      return c.json(createErrorResponse(
        'Failed to update school',
        'UPDATE_ERROR'
      ), 500);
    }
  }

  // Get school statistics
  async getSchoolStats(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const schoolId = c.req.param('id');
      
      if (!schoolId) {
        return c.json(createErrorResponse(
          'School ID is required',
          'MISSING_PARAMETER'
        ), 400);
      }

      const school = await this.dbService.getSchoolById(schoolId);
      if (!school) {
        return c.json(createErrorResponse(
          'School not found',
          'NOT_FOUND'
        ), 404);
      }

      const stats = await this.dbService.getSchoolStatistics(schoolId);

      return c.json(createSuccessResponse({
        school: {
          id: school.id,
          name: school.name,
          status: school.status
        },
        statistics: stats
      }, 'School statistics retrieved successfully'));
    } catch (error: any) {
      return c.json(createErrorResponse(
        'Failed to retrieve school statistics',
        'RETRIEVAL_ERROR'
      ), 500);
    }
  }

  // Validate term start date uniqueness for school
  async validateTermStartDate(c: Context<{ Bindings: Env }>): Promise<Response> {
    try {
      const request = await c.req.json();
      
      // Validate request using centralized validation
      const validation = validateTermStartDateRequest(request);
      if (!validation.valid) {
        const errorMessages = validation.errors.map(err => `${err.field}: ${err.message}`).join('; ');
        return c.json(createErrorResponse(
          errorMessages,
          'VALIDATION_ERROR'
        ), 400);
      }
      
      const { schoolId, startDate, excludeTermId } = request;

      const isValid = await this.dbService.validateTermStartDateUnique(
        schoolId, 
        startDate, 
        excludeTermId
      );

      return c.json(createSuccessResponse({
        isValid,
        message: isValid 
          ? 'Start date is available for this school'
          : 'Another term with this start date already exists for this school'
      }, 'Validation completed'));
    } catch (error: any) {
      return c.json(createErrorResponse(
        'Failed to validate term start date',
        'VALIDATION_ERROR'
      ), 500);
    }
  }
}