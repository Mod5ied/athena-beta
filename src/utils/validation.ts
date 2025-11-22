// Input validation utilities for Nigerian grading system

import {
  ValidationResult,
  ValidationError,
  AssessmentType,
  GradeLevel,
  RecordAssessmentRequest,
  CreateStudentRequest,
  CreateStudentsBatchRequest,
  CreateTermRequest,
  NIGERIAN_GRADING_CONFIG
} from '../types';

/**
 * Validate assessment score recording request
 */
export function validateAssessmentRequest(request: RecordAssessmentRequest): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate student ID
  if (!request.studentId || request.studentId.trim().length === 0) {
    errors.push({ field: 'studentId', message: 'Student ID is required' });
  }

  // Validate subject ID
  if (!request.subjectId || request.subjectId.trim().length === 0) {
    errors.push({ field: 'subjectId', message: 'Subject ID is required' });
  }

  // Validate term ID
  if (!request.termId || request.termId.trim().length === 0) {
    errors.push({ field: 'termId', message: 'Term ID is required' });
  }

  // Validate assessment type
  const validAssessmentTypes: AssessmentType[] = ['weekly', 'summative', 'exam'];
  if (!validAssessmentTypes.includes(request.assessmentType)) {
    errors.push({
      field: 'assessmentType',
      message: 'Assessment type must be weekly, summative, or exam'
    });
  }

  // Validate score
  if (typeof request.score !== 'number' || isNaN(request.score)) {
    errors.push({ field: 'score', message: 'Score must be a valid number' });
  } else {
    const maxPoints = getMaxPointsForAssessmentType(request.assessmentType);
    if (request.score < 0 || request.score > maxPoints) {
      errors.push({
        field: 'score',
        message: `Score must be between 0 and ${maxPoints} for ${request.assessmentType} assessment`
      });
    }
  }

  // Validate week for weekly assessments
  if (request.assessmentType === 'weekly') {
    if (!request.week || request.week < 2 || request.week === 7) {
      errors.push({
        field: 'week',
        message: 'Weekly assessments allowed for weeks 2-11 excluding week 7 (summative week)'
      });
    }
  } else if (request.assessmentType === 'summative') {
    if (!request.week || request.week !== 7) {
      errors.push({
        field: 'week',
        message: 'Summative assessment must be in week 7'
      });
    }
  } else if (request.assessmentType === 'exam') {
    // Exams require a week parameter and can be recorded in any valid week
    if (!request.week) {
      errors.push({
        field: 'week',
        message: 'Week parameter is required for exam assessments'
      });
    } else if (request.week < 1) {
      errors.push({
        field: 'week',
        message: 'Exam week must be a valid positive number'
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate create student request
 */
export function validateCreateStudentRequest(request: CreateStudentRequest): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate first name
  if (!request.firstName || request.firstName.trim().length === 0) {
    errors.push({ field: 'firstName', message: 'First name is required' });
  } else if (request.firstName.trim().length < 2) {
    errors.push({ field: 'firstName', message: 'First name must be at least 2 characters long' });
  } else if (request.firstName.trim().length > 50) {
    errors.push({ field: 'firstName', message: 'First name must not exceed 50 characters' });
  }

  // Validate last name
  if (!request.lastName || request.lastName.trim().length === 0) {
    errors.push({ field: 'lastName', message: 'Last name is required' });
  } else if (request.lastName.trim().length < 2) {
    errors.push({ field: 'lastName', message: 'Last name must be at least 2 characters long' });
  } else if (request.lastName.trim().length > 50) {
    errors.push({ field: 'lastName', message: 'Last name must not exceed 50 characters' });
  }

  // // Validate grade level
  // const validGradeLevels: GradeLevel[] = [
  //   'Basic_1', 'Basic_2', 'Basic_3', 'Basic_4', 'Basic_5', 'Basic_6'
  // ];
  // if (!validGradeLevels.includes(request.gradeLevel)) {
  //   errors.push({ 
  //     field: 'gradeLevel', 
  //     message: 'Grade level must be one of: Basic_1, Basic_2, Basic_3, Basic_4, Basic_5, Basic_6' 
  //   });
  // }

  // // Validate date of birth
  // if (!request.dateOfBirth) {
  //   errors.push({ field: 'dateOfBirth', message: 'Date of birth is required' });
  // } else if (isNaN(Date.parse(request.dateOfBirth))) {
  //   errors.push({ field: 'dateOfBirth', message: 'Date of birth must be a valid date' });
  // }

  // // Validate gender
  // if (!request.gender || !['Male', 'Female'].includes(request.gender)) {
  //   errors.push({ field: 'gender', message: 'Gender must be Male or Female' });
  // }

  // // Optional guardian name validation
  // if (request.guardianName && request.guardianName.trim().length > 100) {
  //   errors.push({ field: 'guardianName', message: 'Guardian name must not exceed 100 characters' });
  // }

  // // Optional guardian phone validation
  // if (request.guardianPhone && (request.guardianPhone.trim().length < 10 || request.guardianPhone.trim().length > 15)) {
  //   errors.push({ field: 'guardianPhone', message: 'Guardian phone must be between 10 and 15 characters' });
  // }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate create students batch request
 */
export function validateCreateStudentsBatchRequest(request: any): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate schoolId
  if (!request.schoolId || request.schoolId.trim().length === 0) {
    errors.push({ field: 'schoolId', message: 'School ID is required' });
  }

  // Validate students array
  if (!request.students || !Array.isArray(request.students)) {
    errors.push({ field: 'students', message: 'Students must be an array' });
  } else if (request.students.length === 0) {
    errors.push({ field: 'students', message: 'At least one student is required' });
  } else if (request.students.length > 100) {
    errors.push({ field: 'students', message: 'Cannot create more than 100 students at once' });
  } else {
    // Validate each student in the batch
    request.students.forEach((student: any, index: number) => {
      const studentValidation = validateCreateStudentRequest(student);
      if (!studentValidation.valid) {
        studentValidation.errors.forEach(error => {
          errors.push({
            field: `students[${index}].${error.field}`,
            message: error.message
          });
        });
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate create term request
 */
export function validateCreateTermRequest(request: CreateTermRequest): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate name
  if (!request.name || request.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'Term name is required' });
  } else if (request.name.trim().length > 100) {
    errors.push({ field: 'name', message: 'Term name must not exceed 100 characters' });
  }

  // Validate start date
  if (!request.startDate) {
    errors.push({ field: 'startDate', message: 'Start date is required' });
  } else if (isNaN(Date.parse(request.startDate))) {
    errors.push({ field: 'startDate', message: 'Start date must be a valid date' });
  }

  // Validate end date
  if (!request.endDate) {
    errors.push({ field: 'endDate', message: 'End date is required' });
  } else if (isNaN(Date.parse(request.endDate))) {
    errors.push({ field: 'endDate', message: 'End date must be a valid date' });
  }

  // Validate date range
  if (request.startDate && request.endDate) {
    const startDate = new Date(request.startDate);
    const endDate = new Date(request.endDate);

    if (endDate <= startDate) {
      errors.push({ field: 'endDate', message: 'End date must be after start date' });
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate UUID format
 */
export function isValidUUID(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

/**
 * Validate Nigerian grading parameters
 */
export function validateGradingParameters(
  assessmentType: AssessmentType,
  score: number,
  week?: number
): ValidationResult {
  const errors: ValidationError[] = [];

  const maxPoints = getMaxPointsForAssessmentType(assessmentType);

  if (score < 0 || score > maxPoints) {
    errors.push({
      field: 'score',
      message: `Score must be between 0 and ${maxPoints} for ${assessmentType} assessment`
    });
  }

  if (assessmentType === 'weekly' && (!week || week < 2 || week === 7)) {
    errors.push({
      field: 'week',
      message: 'Weekly assessments allowed for weeks 2-11 excluding week 7 (summative week)'
    });
  }

  if (assessmentType === 'summative' && (!week || week !== 7)) {
    errors.push({
      field: 'week',
      message: 'Summative assessment must be in week 7'
    });
  }

  if (assessmentType === 'exam') {
    if (!week) {
      errors.push({
        field: 'week',
        message: 'Week parameter is required for exam assessments'
      });
    } else if (week < 1) {
      errors.push({
        field: 'week',
        message: 'Exam week must be a valid positive number'
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Get maximum points for assessment type
 */
export function getMaxPointsForAssessmentType(assessmentType: AssessmentType): number {
  const { MAX_POINTS } = NIGERIAN_GRADING_CONFIG;

  switch (assessmentType) {
    case 'weekly':
      return MAX_POINTS.WEEKLY;
    case 'summative':
      return MAX_POINTS.SUMMATIVE;
    case 'exam':
      return MAX_POINTS.EXAM;
    default:
      return 0;
  }
}

/**
 * Validate Nigerian term week
 */
export function validateTermWeek(week: number, totalWeeks: number = 13): ValidationResult {
  const errors: ValidationError[] = [];

  if (!Number.isInteger(week) || week < 1 || week > totalWeeks) {
    errors.push({
      field: 'week',
      message: `Week must be an integer between 1 and ${totalWeeks}`
    });
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate grade level progression
 */
export function validateGradeProgression(currentLevel: GradeLevel): {
  canProgress: boolean;
  nextLevel: GradeLevel | 'JSS_1' | null;
  message: string;
} {
  const progressionMap: Record<GradeLevel, GradeLevel | 'JSS_1'> = {
    'Basic_1': 'Basic_2',
    'Basic_2': 'Basic_3',
    'Basic_3': 'Basic_4',
    'Basic_4': 'Basic_5',
    'Basic_5': 'Basic_6',
    'Basic_6': 'JSS_1'
  };

  const nextLevel = progressionMap[currentLevel];

  if (!nextLevel) {
    return {
      canProgress: false,
      nextLevel: null,
      message: 'Invalid grade level for progression'
    };
  }

  if (nextLevel === 'JSS_1') {
    return {
      canProgress: true,
      nextLevel,
      message: 'Student progresses to Junior Secondary School'
    };
  }

  return {
    canProgress: true,
    nextLevel,
    message: `Student progresses to ${nextLevel}`
  };
}

/**
 * Sanitize and validate input strings
 */
export function sanitizeInput(input: string, maxLength: number = 255): string {
  if (typeof input !== 'string') {
    throw new Error('Input must be a string');
  }

  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML
    .substring(0, maxLength);
}