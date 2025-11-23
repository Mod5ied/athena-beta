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
  CreateSchoolRequest,
  SchoolType,
  TermSubjectRequest,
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

  // Validate school ID
  if (!request.schoolId || request.schoolId.trim().length === 0) {
    errors.push({ field: 'schoolId', message: 'School ID is required' });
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

  // Validate total weeks
  if (!request.totalWeeks || request.totalWeeks < 10 || request.totalWeeks > 13) {
    errors.push({ field: 'totalWeeks', message: 'Total weeks must be between 10 and 13' });
  }

  // Validate academic year
  if (!request.academicYear || request.academicYear.trim().length === 0) {
    errors.push({ field: 'academicYear', message: 'Academic year is required' });
  }

  // Validate subjects array
  if (!request.subjects || !Array.isArray(request.subjects)) {
    errors.push({ field: 'subjects', message: 'Subjects array is required' });
  } else if (request.subjects.length === 0) {
    errors.push({ field: 'subjects', message: 'At least one subject is required' });
  } else if (request.subjects.length > 20) {
    errors.push({ field: 'subjects', message: 'Cannot create more than 20 subjects per term' });
  } else {
    // Validate each subject in the array
    const validGradeLevels: GradeLevel[] = ['Basic_1', 'Basic_2', 'Basic_3', 'Basic_4', 'Basic_5', 'Basic_6'];
    const subjectNames = new Set<string>();
    
    request.subjects.forEach((subject, index) => {
      // Validate subject name
      if (!subject.name || subject.name.trim().length === 0) {
        errors.push({ field: `subjects[${index}].name`, message: 'Subject name is required' });
      } else if (subject.name.trim().length < 2) {
        errors.push({ field: `subjects[${index}].name`, message: 'Subject name must be at least 2 characters long' });
      } else if (subject.name.trim().length > 100) {
        errors.push({ field: `subjects[${index}].name`, message: 'Subject name must not exceed 100 characters' });
      } else {
        const trimmedName = subject.name.trim().toLowerCase();
        if (subjectNames.has(trimmedName)) {
          errors.push({ field: `subjects[${index}].name`, message: 'Subject names must be unique within the term' });
        } else {
          subjectNames.add(trimmedName);
        }
      }

      // Validate grade level array
      if (!subject.gradeLevel || !Array.isArray(subject.gradeLevel)) {
        errors.push({ field: `subjects[${index}].gradeLevel`, message: 'Grade level must be an array' });
      } else if (subject.gradeLevel.length === 0) {
        errors.push({ field: `subjects[${index}].gradeLevel`, message: 'At least one grade level is required' });
      } else {
        const invalidGrades = subject.gradeLevel.filter(grade => !validGradeLevels.includes(grade));
        if (invalidGrades.length > 0) {
          errors.push({ 
            field: `subjects[${index}].gradeLevel`, 
            message: `Invalid grade levels: ${invalidGrades.join(', ')}. Valid grades are: ${validGradeLevels.join(', ')}` 
          });
        }
        // Check for duplicates
        const uniqueGrades = new Set(subject.gradeLevel);
        if (uniqueGrades.size !== subject.gradeLevel.length) {
          errors.push({ field: `subjects[${index}].gradeLevel`, message: 'Grade levels must be unique' });
        }
      }
    });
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
 * Validate create school request
 */
export function validateCreateSchoolRequest(request: CreateSchoolRequest): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate school name
  if (!request.name || request.name.trim().length === 0) {
    errors.push({ field: 'name', message: 'School name is required' });
  } else if (request.name.trim().length < 3) {
    errors.push({ field: 'name', message: 'School name must be at least 3 characters long' });
  } else if (request.name.trim().length > 100) {
    errors.push({ field: 'name', message: 'School name must not exceed 100 characters' });
  }

  // Validate school head
  if (!request.schoolHead || request.schoolHead.trim().length === 0) {
    errors.push({ field: 'schoolHead', message: 'School head name is required' });
  } else if (request.schoolHead.trim().length < 2) {
    errors.push({ field: 'schoolHead', message: 'School head name must be at least 2 characters long' });
  } else if (request.schoolHead.trim().length > 100) {
    errors.push({ field: 'schoolHead', message: 'School head name must not exceed 100 characters' });
  }

  // Validate contact information
  if (!request.contact) {
    errors.push({ field: 'contact', message: 'Contact information is required' });
  } else {
    // Validate email
    if (!request.contact.email || request.contact.email.trim().length === 0) {
      errors.push({ field: 'contact.email', message: 'Contact email is required' });
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(request.contact.email)) {
        errors.push({ field: 'contact.email', message: 'Contact email must be a valid email address' });
      }
    }

    // // Validate phone
    // if (!request.contact.phone || request.contact.phone.trim().length === 0) {
    //   errors.push({ field: 'contact.phone', message: 'Contact phone is required' });
    // } else if (request.contact.phone.trim().length < 10 || request.contact.phone.trim().length > 15) {
    //   errors.push({ field: 'contact.phone', message: 'Contact phone must be between 10 and 15 characters' });
    // }

    // Validate address if provided
    if (request.contact.address) {
      if (!request.contact.address.street || request.contact.address.street.trim().length === 0) {
        errors.push({ field: 'contact.address.street', message: 'Street address is required' });
      }
      if (!request.contact.address.city || request.contact.address.city.trim().length === 0) {
        errors.push({ field: 'contact.address.city', message: 'City is required' });
      }
      if (!request.contact.address.state || request.contact.address.state.trim().length === 0) {
        errors.push({ field: 'contact.address.state', message: 'State is required' });
      }
    }
  }

  // Validate school types
  if (!request.type || !Array.isArray(request.type) || request.type.length === 0) {
    errors.push({ field: 'type', message: 'At least one school type is required' });
  } else {
    const validTypes = Object.values(SchoolType);
    const invalidTypes = request.type.filter(type => !validTypes.includes(type));
    if (invalidTypes.length > 0) {
      errors.push({ 
        field: 'type', 
        message: `Invalid school types: ${invalidTypes.join(', ')}. Valid types are: ${validTypes.join(', ')}` 
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate school update request
 */
export function validateSchoolUpdateRequest(request: Partial<CreateSchoolRequest>): ValidationResult {
  const errors: ValidationError[] = [];

  // Only validate provided fields for updates
  if (request.name !== undefined) {
    if (!request.name || request.name.trim().length === 0) {
      errors.push({ field: 'name', message: 'School name cannot be empty' });
    } else if (request.name.trim().length < 3) {
      errors.push({ field: 'name', message: 'School name must be at least 3 characters long' });
    } else if (request.name.trim().length > 100) {
      errors.push({ field: 'name', message: 'School name must not exceed 100 characters' });
    }
  }

  if (request.schoolHead !== undefined) {
    if (!request.schoolHead || request.schoolHead.trim().length === 0) {
      errors.push({ field: 'schoolHead', message: 'School head name cannot be empty' });
    } else if (request.schoolHead.trim().length < 2) {
      errors.push({ field: 'schoolHead', message: 'School head name must be at least 2 characters long' });
    } else if (request.schoolHead.trim().length > 100) {
      errors.push({ field: 'schoolHead', message: 'School head name must not exceed 100 characters' });
    }
  }

  if (request.type !== undefined) {
    if (!Array.isArray(request.type) || request.type.length === 0) {
      errors.push({ field: 'type', message: 'At least one school type is required' });
    } else {
      const validTypes = Object.values(SchoolType);
      const invalidTypes = request.type.filter(type => !validTypes.includes(type));
      if (invalidTypes.length > 0) {
        errors.push({ 
          field: 'type', 
          message: `Invalid school types: ${invalidTypes.join(', ')}. Valid types are: ${validTypes.join(', ')}` 
        });
      }
    }
  }

  if (request.contact !== undefined) {
    if (request.contact.email !== undefined) {
      if (!request.contact.email || request.contact.email.trim().length === 0) {
        errors.push({ field: 'contact.email', message: 'Contact email cannot be empty' });
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(request.contact.email)) {
          errors.push({ field: 'contact.email', message: 'Contact email must be a valid email address' });
        }
      }
    }

    if (request.contact.phone !== undefined) {
      if (!request.contact.phone || request.contact.phone.trim().length === 0) {
        errors.push({ field: 'contact.phone', message: 'Contact phone cannot be empty' });
      } else if (request.contact.phone.trim().length < 10 || request.contact.phone.trim().length > 15) {
        errors.push({ field: 'contact.phone', message: 'Contact phone must be between 10 and 15 characters' });
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate term start date request
 */
export function validateTermStartDateRequest(request: {
  schoolId: string;
  startDate: string;
  excludeTermId?: string;
}): ValidationResult {
  const errors: ValidationError[] = [];

  // Validate school ID
  if (!request.schoolId || request.schoolId.trim().length === 0) {
    errors.push({ field: 'schoolId', message: 'School ID is required' });
  }

  // Validate start date
  if (!request.startDate || request.startDate.trim().length === 0) {
    errors.push({ field: 'startDate', message: 'Start date is required' });
  } else if (isNaN(Date.parse(request.startDate))) {
    errors.push({ field: 'startDate', message: 'Start date must be a valid date' });
  }

  // Validate exclude term ID if provided
  if (request.excludeTermId !== undefined && request.excludeTermId.trim().length === 0) {
    errors.push({ field: 'excludeTermId', message: 'Exclude term ID cannot be empty if provided' });
  }

  return {
    valid: errors.length === 0,
    errors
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