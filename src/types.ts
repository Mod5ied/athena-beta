// SchoolPilot Athena-Beta Type Definitions
// Nigerian Grading System - Simplified Single-Teacher Model

export interface Env {
  FIREBASE_PROJECT_ID: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string;
  FIREBASE_TOKEN_CACHE?: KVNamespace;
  CACHE?: KVNamespace;
  AI: Ai; // Cloudflare Workers AI binding
  ENVIRONMENT: string;
  // Allow for additional bindings
  [key: string]: any;
}

// Base Types
export interface MetaTimestamps {
  createdAt: string;
  updatedAt: string | null;
}

// User and Authentication Types
export type UserRole = 'admin' | 'teacher' | 'guardian' | 'student';

export interface User {
  id: string; // Firebase Auth UID
  email: string;
  name: string;
  role: UserRole;
  schoolId: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export type AssessmentType = 'weekly' | 'summative' | 'exam';
export type GradeLevel = 'Basic_1' | 'Basic_2' | 'Basic_3' | 'Basic_4' | 'Basic_5' | 'Basic_6';
export type PromotionStatus = 'promoted' | 'retained' | 'conditional';
export type GradeLetter = 'A' | 'B' | 'C' | 'D' | 'F';
export type SchoolType = 'PRIMARY' | 'SECONDARY' | 'MIXED';
export type SchoolStatus = 'ONBOARDED' | 'PENDING' | 'SUSPENDED';

// Enum constants for validation
export const SchoolType = {
  PRIMARY: 'PRIMARY' as const,
  SECONDARY: 'SECONDARY' as const,
  MIXED: 'MIXED' as const
} as const;

export const SchoolStatus = {
  ONBOARDED: 'ONBOARDED' as const,
  PENDING: 'PENDING' as const,
  SUSPENDED: 'SUSPENDED' as const
} as const;

// School Model
export interface School {
  id: string;
  tenantId: string;
  name: string;
  schoolHead: string;
  type: SchoolType[];
  status: SchoolStatus;
  contact: {
    email: string;
    phone: string;
    website?: string;
    address: {
      street: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
    };
  };
  configuration: {
    timezone: string;
    currency: string;
    language: string[];
    academicYear?: {
      start: string;
      end: string;
    };
  };
  createdAt: string;
  updatedAt?: string;
}

// Student Model
export interface Student {
  id: string;
  schoolId: string;
  firstName: string;
  lastName: string;
  name: string;
  gradeLevel: GradeLevel;
  dateOfBirth: string;
  gender: string;
  guardianName?: string;
  guardianPhone?: string;
  address?: string;
  enrollmentDate: string;
  isActive: boolean;
  createdAt: string;
}

// Subject Model
export interface Subject {
  id: string;
  schoolId: string;
  termId: string; // Associate subject with specific term
  name: string;
  gradeLevel: GradeLevel[]; // Array of grades that offer this subject
  createdAt: string;
}

// Term Model
export interface Term {
  id: string;
  name: string;
  schoolId: string;
  startDate: string;
  endDate: string;
  currentWeek: number;
  totalWeeks: number;
  status: 'active' | 'completed' | 'upcoming';
  academicYear: string;
  subjects: { name: string; gradeLevel: GradeLevel[]; }[]; // Array of simplified subject objects
  createdAt: string;
}

// Grade Record Model - Individual Assessment Scores
export interface GradeRecord {
  id: string;
  studentId: string;
  subjectId: string;
  termId: string;
  assessmentType: AssessmentType;
  score: number;
  maxPoints: number;
  week?: number; // 2-11 for weekly, 12 for summative, null for exam
  gradedAt: string;
  percentageCached: number;
}

// Subject Total Model - Nigerian Weighted Calculations
export interface SubjectTotal {
  id: string;
  studentId: string;
  subjectId: string;
  termId: string;
  weeklyAverage: number;    // Average of weekly assessments (weeks 2-11)
  summativeScore: number;   // Week 12 summative test score
  examScore: number;        // Exam score (flexible timing)
  totalScore: number;       // Nigerian weighted: (weekly*0.6 + summative*0.2 + exam*0.2)
  percentage: number;       // Total score as percentage
  grade: GradeLetter;       // A, B, C, D, F based on percentage
  passStatus: boolean;      // true if >= 40%
  calculatedAt: string;
}

// Term Result Model - Complete Student Performance
export interface TermResult {
  id: string;
  studentId: string;
  termId: string;
  totalSubjects: number;
  subjectsPassed: number;
  subjectsFailed: number;
  coreSubjectsPassed: number;
  overallAverage: number;
  overallGrade: GradeLetter;
  classPosition?: number;
  promotionStatus: PromotionStatus;
  promotionRecommendation?: string;
  calculatedAt: string;
}

// Promotion Result Model - Nigerian Promotion Analysis
export interface PromotionResult {
  studentId: string;
  termId: string;
  currentGradeLevel: GradeLevel;
  nextGradeLevel: GradeLevel | null;
  promotionStatus: PromotionStatus;
  termAverage: number;
  totalSubjects: number;
  passedSubjects: number;
  failedSubjects: number;
  coreSubjectsStatus: {
    subjectName: string;
    passed: boolean;
    score: number;
    required: boolean;
  }[];
  recommendations: string[];
  meetsMinimumSubjects: boolean;  // Must pass at least 5 subjects
  meetsAverageRequirement: boolean; // Must have 40%+ average
  meetsCoreCriteria: boolean;     // Must pass all core subjects
  calculatedAt: string;
}

// API Response Types
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface APIError {
  code: string;
  message: string;
  details?: any;
}

// Request Types
export interface RecordAssessmentRequest {
  studentId: string;
  subjectId: string;
  termId: string;
  assessmentType: AssessmentType;
  score: number;
  week?: number;
}

export interface CreateSchoolRequest {
  name: string;
  schoolHead: string;
  type: SchoolType[];
  contact: {
    email: string;
    phone: string;
    website?: string;
    address: {
      street: string;
      city: string;
      state: string;
      country?: string;
      postalCode: string;
    };
  };
  configuration: {
    timezone: string;
    currency: string;
    language: string[];
    academicYear?: {
      start: string;
      end: string;
    };
  };
}

export interface CreateStudentRequest {
  firstName: string;
  lastName: string;
  gradeLevel: GradeLevel;
  dateOfBirth: string;
  gender: string;
  guardianName?: string;
  guardianPhone?: string;
  address?: string;
  enrollmentDate?: string;
}

export interface CreateStudentsBatchRequest {
  schoolId: string;
  students: CreateStudentRequest[];
}

export interface CreateTermRequest {
  name: string;
  schoolId: string;
  startDate: string;
  endDate: string;
  totalWeeks: number;
  academicYear: string;
  subjects: TermSubjectRequest[]; // Array of subjects to create with this term
}

export interface CreateSubjectRequest {
  name: string;
  gradeLevel: GradeLevel[]; // Array of grades that offer this subject
}

// Subject creation within term context
export interface TermSubjectRequest {
  name: string;
  gradeLevel: GradeLevel[]; // Array of grades that offer this subject
}

// Nigerian Education Constants
export const NIGERIAN_GRADING_CONFIG = {
  // Assessment Weights (must total 100%)
  WEIGHTS: {
    WEEKLY: 0.6,     // 60%
    SUMMATIVE: 0.2,  // 20% 
    EXAM: 0.2        // 20%
  },
  
  // Maximum Points per Assessment Type
  MAX_POINTS: {
    WEEKLY: 5,
    SUMMATIVE: 20,
    EXAM: 20
  },
  
  // Grade Boundaries
  GRADE_BOUNDARIES: {
    A: { min: 70, max: 100, description: 'Distinction' },
    B: { min: 60, max: 69, description: 'Credit' },
    C: { min: 50, max: 59, description: 'Pass' },
    D: { min: 40, max: 49, description: 'Pass' },
    F: { min: 0, max: 39, description: 'Fail' }
  },
  
  // Promotion Criteria
  PROMOTION: {
    PASS_MARK: 40,           // Minimum 40% to pass a subject
    MIN_SUBJECTS_PASS: 5,    // Must pass at least 5 subjects
    MIN_AVERAGE: 40,         // Must have 40%+ overall average
    CORE_SUBJECTS: ['English Language', 'Mathematics', 'Basic Science']
  },
  
  // Term Structure
  TERM: {
    TOTAL_WEEKS: 12,
    REVISION_WEEK: 1,        // Week 1 - No assessments
    WEEKLY_WEEKS: [2,3,4,5,6,7,8,9,10,11], // Weeks 2-11 - Weekly assessments
    SUMMATIVE_WEEK: 12,      // Week 12 - Summative tests
    MAX_WEEKLY_ASSESSMENTS: 10 // Maximum weekly assessments per term
  }
} as const;

// Grade Level Progression Map
export const GRADE_PROGRESSION: Record<GradeLevel, GradeLevel | 'JSS_1'> = {
  'Basic_1': 'Basic_2',
  'Basic_2': 'Basic_3', 
  'Basic_3': 'Basic_4',
  'Basic_4': 'Basic_5',
  'Basic_5': 'Basic_6',
  'Basic_6': 'JSS_1' // Transition to Junior Secondary
} as const;

// Helper Types
export type DatabaseRow = Record<string, any>;
export type QueryParams = Record<string, string | number | boolean>;

// Validation Schemas (for runtime validation)
export interface ValidationError {
  field: string;
  message: string;
  value?: any;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

// Analytics Types
export interface GradeDistribution {
  grade: GradeLetter;
  count: number;
  percentage: number;
}

export interface SubjectPerformance {
  subjectId: string;
  subjectName: string;
  averageScore: number;
  totalStudents: number;
  passRate: number;
}

export interface ClassSummary {
  termId: string;
  gradeLevel: GradeLevel;
  totalStudents: number;
  averageScore: number;
  promotionRate: number;
  gradeDistribution: GradeDistribution[];
  subjectPerformance: SubjectPerformance[];
}

// OCR Types
export interface OCRRequest {
  image: string; // base64 encoded image data
}

export interface OCRResponse {
  success: boolean;
  extractedText: string;
  confidence?: number;
  extractedData?: {
    students?: ExtractedStudent[];
    metadata?: {
      totalStudents: number;
      processingTime: number;
      imageAnalysis: {
        width: number;
        height: number;
        format: string;
      };
    };
  };
  error?: string;
}

export interface ExtractedStudent {
  name: string;
  confidence: number;
  position: {
    line: number;
    column?: number;
  };
  suggestedParsing?: {
    firstName?: string;
    lastName?: string;
    fullName: string;
  };
}

export interface OCRProcessingResult {
  text: string;
  confidence: number;
  processingTime: number;
  imageMetadata: {
    width: number;
    height: number;
    format: string;
    size: number;
  };
}