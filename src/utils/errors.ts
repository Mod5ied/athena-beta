// Error handling and API response utilities

import { APIResponse, APIError, ValidationResult, ValidationError as ValidationErrorType } from '../types';

/**
 * Create success API response
 */
export function createSuccessResponse<T>(
  data: T, 
  message?: string
): APIResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
  };
}

/**
 * Create error API response
 */
export function createErrorResponse(
  message: string, 
  code: string = 'INTERNAL_ERROR',
  details?: any
): APIResponse {
  return {
    success: false,
    error: message,
    timestamp: new Date().toISOString()
  };
}

/**
 * Create validation error response
 */
export function createValidationErrorResponse(
  errors: ValidationErrorType[]
): APIResponse {
  return {
    success: false,
    error: 'Validation failed',
    message: errors.map(e => `${e.field}: ${e.message}`).join(', '),
    timestamp: new Date().toISOString()
  };
}

/**
 * Application error class
 */
export class AppError extends Error {
  public code: string;
  public statusCode: number;
  public details?: any;

  constructor(
    message: string, 
    code: string = 'INTERNAL_ERROR', 
    statusCode: number = 500,
    details?: any
  ) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

/**
 * Validation error class
 */
export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}

/**
 * Not found error class
 */
export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 'NOT_FOUND', 404);
    this.name = 'NotFoundError';
  }
}

/**
 * Duplicate error class
 */
export class DuplicateError extends AppError {
  constructor(resource: string) {
    super(`${resource} already exists`, 'DUPLICATE', 409);
    this.name = 'DuplicateError';
  }
}

/**
 * Nigerian grading validation errors
 */
export class GradingValidationError extends ValidationError {
  constructor(message: string, details?: any) {
    super(`Grading validation failed: ${message}`, details);
    this.name = 'GradingValidationError';
  }
}

/**
 * Handle and format errors for API response
 */
export function handleError(error: unknown): APIResponse {
  if (error instanceof AppError) {
    return createErrorResponse(error.message, error.code, error.details);
  }

  if (error instanceof Error) {
    return createErrorResponse(error.message, 'INTERNAL_ERROR');
  }

  return createErrorResponse('An unknown error occurred', 'UNKNOWN_ERROR');
}

/**
 * Async error wrapper for controllers
 */
export function asyncHandler(
  handler: (c: any) => Promise<any>
) {
  return async (c: any): Promise<any> => {
    try {
      return await handler(c);
    } catch (error) {
      const errorResponse = handleError(error);
      const status = error instanceof AppError ? error.statusCode : 500;
      return c.json(errorResponse, { status });
    }
  };
}