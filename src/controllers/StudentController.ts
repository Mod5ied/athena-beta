// StudentController.ts - Student Management API with Multi-Tenancy Support
import { DatabaseService } from '../services/DatabaseService';
import { 
  createSuccessResponse, 
  createErrorResponse, 
  asyncHandler,
  NotFoundError 
} from '../utils/errors';
import { 
  validateCreateStudentRequest,
  validateCreateStudentsBatchRequest
} from '../utils/validation';
import { 
  CreateStudentRequest, 
  CreateStudentsBatchRequest,
  Student,
  GradeLevel 
} from '../types';
import { v7 as uuidv7 } from 'uuid';

export class StudentController {
  private db: DatabaseService;

  constructor(db: DatabaseService) {
    this.db = db;
  }

  /**
   * Create new student
   * POST /api/v1/students
   */
  createStudent = asyncHandler(async (c: any) => {
    const request: CreateStudentRequest = await c.req.json();
    const schoolId = c.req.query('schoolId') || c.req.header('X-School-ID');

    // Validate school ID is provided
    if (!schoolId) {
      return c.json(createErrorResponse(
        'School ID is required (provide via ?schoolId= query param or X-School-ID header)',
        'MISSING_SCHOOL_ID'
      ), 400);
    }

    // Validate request
    const validation = validateCreateStudentRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse('Validation failed: ' + 
        validation.errors.map(e => `${e.field}: ${e.message}`).join(', ')
      ), 400);
    }

    const now = new Date().toISOString();
    const student: Student = {
      id: uuidv7(),
      schoolId: schoolId,
      firstName: request.firstName.trim(),
      lastName: request.lastName.trim(),
      name: `${request.firstName.trim()} ${request.lastName.trim()}`,
      gradeLevel: request.gradeLevel,
      dateOfBirth: request.dateOfBirth,
      gender: request.gender,
      guardianName: request.guardianName,
      guardianPhone: request.guardianPhone,
      address: request.address,
      enrollmentDate: request.enrollmentDate || now,
      isActive: true,
      createdAt: now
    };

    const createdStudent = await this.db.createStudent(student);

    // Return slim response without full student data for better performance
    return c.json({
      success: true,
      message: 'Student created successfully',
      timestamp: new Date().toISOString()
    }, 201);
  });

  /**
   * Create multiple students in batch
   * POST /api/v1/students/batch
   */
  createStudentsBatch = asyncHandler(async (c: any) => {
    const request: CreateStudentsBatchRequest = await c.req.json();

    // Validate request
    const validation = validateCreateStudentsBatchRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse('Validation failed: ' + 
        validation.errors.map(e => `${e.field}: ${e.message}`).join(', ')
      ), 400);
    }

    // Verify school exists
    const school = await this.db.getSchoolById(request.schoolId);
    if (!school) {
      return c.json(createErrorResponse('School not found', 'SCHOOL_NOT_FOUND'), 404);
    }

    const now = new Date().toISOString();
    const students: Student[] = request.students.map(studentRequest => ({
      id: uuidv7(),
      schoolId: request.schoolId,
      firstName: studentRequest.firstName.trim(),
      lastName: studentRequest.lastName.trim(),
      name: `${studentRequest.firstName.trim()} ${studentRequest.lastName.trim()}`,
      gradeLevel: studentRequest.gradeLevel,
      dateOfBirth: studentRequest.dateOfBirth,
      gender: studentRequest.gender,
      guardianName: studentRequest.guardianName,
      guardianPhone: studentRequest.guardianPhone,
      address: studentRequest.address,
      enrollmentDate: studentRequest.enrollmentDate || now,
      isActive: true,
      createdAt: now
    }));

    const createdStudents = await this.db.createStudentsBatch(students);

    // Return slim response without full student data for better performance
    return c.json({
      success: true,
      message: `${createdStudents.length} students created successfully`,
      timestamp: new Date().toISOString()
    }, 201);
  });

  /**
   * Get all students
   * GET /api/v1/students
   */
  getAllStudents = asyncHandler(async (c: any) => {
    const gradeLevel = c.req.query('gradeLevel') as GradeLevel;

    const students = gradeLevel 
      ? await this.db.getStudentsByGradeLevel(gradeLevel)
      : await this.db.getAllStudents();

    return c.json(createSuccessResponse({
      totalStudents: students.length,
      gradeLevel: gradeLevel || 'all',
      students
    }, 'Students retrieved successfully'));
  });

  /**
   * Get student by ID
   * GET /api/v1/students/:id
   */
  getStudent = asyncHandler(async (c: any) => {
    const studentId = c.req.param('id');

    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError('Student');
    }

    return c.json(createSuccessResponse(student, 'Student retrieved successfully'));
  });

  /**
   * Get students by grade level
   * GET /api/v1/students/grade/:gradeLevel
   */
  getStudentsByGrade = asyncHandler(async (c: any) => {
    const gradeLevel = c.req.param('gradeLevel') as GradeLevel;

    const validGradeLevels: GradeLevel[] = [
      'Basic_1', 'Basic_2', 'Basic_3', 'Basic_4', 'Basic_5', 'Basic_6'
    ];

    if (!validGradeLevels.includes(gradeLevel)) {
      return c.json(createErrorResponse('Invalid grade level'), 400);
    }

    const students = await this.db.getStudentsByGradeLevel(gradeLevel);

    return c.json(createSuccessResponse({
      gradeLevel,
      totalStudents: students.length,
      students
    }, 'Students retrieved successfully'));
  });

  /**
   * Get students by school (minimal fields for performance)
   * GET /api/v1/students/school/:schoolId
   */
  getStudentsBySchool = asyncHandler(async (c: any) => {
    const schoolId = c.req.param('schoolId');

    if (!schoolId) {
      return c.json(createErrorResponse('School ID is required'), 400);
    }

    const students = await this.db.getStudentsBySchoolId(schoolId);

    // Return only minimal fields for performance
    const minimalStudents = students.map(student => ({
      id: student.id,
      name: student.name,
      gradeLevel: student.gradeLevel,
      gender: student.gender
    }));

    return c.json(createSuccessResponse({
      schoolId,
      totalStudents: minimalStudents.length,
      students: minimalStudents
    }, 'Students retrieved successfully'));
  });

  /**
   * Get student academic summary
   * GET /api/v1/students/:id/summary/:termId
   */
  getStudentSummary = asyncHandler(async (c: any) => {
    const studentId = c.req.param('id');
    const termId = c.req.param('termId');

    // Verify student exists
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError('Student');
    }

    // Get term result if it exists
    const termResult = await this.db.getTermResult(studentId, termId);
    
    // Get subject totals
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    
    // Get assessments
    const assessments = await this.db.getStudentAssessments(studentId, termId);

    // Enrich subject totals with subject names
    const enrichedSubjectTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedSubjectTotals.push({
        ...total,
        subjectName: subject?.name || 'Unknown Subject',
        subjectCode: subject?.code || 'N/A',
        isCore: subject?.isCore || false
      });
    }

    return c.json(createSuccessResponse({
      student,
      termResult,
      subjectTotals: enrichedSubjectTotals,
      totalAssessments: assessments.gradeRecords.length,
      completedSubjects: subjectTotals.length
    }, 'Student summary retrieved successfully'));
  });

  /**
   * Health check for student service
   * GET /api/v1/students/health
   */
  healthCheck = asyncHandler(async (c: any) => {
    const totalStudents = await this.db.getTableRowCount('students');
    
    // Count by grade level
    const gradeCounts: Record<string, number> = {};
    const allStudents = await this.db.getAllStudents();
    
    for (const student of allStudents) {
      gradeCounts[student.gradeLevel] = (gradeCounts[student.gradeLevel] || 0) + 1;
    }

    return c.json(createSuccessResponse({
      status: 'healthy',
      totalStudents,
      gradeDistribution: gradeCounts,
      timestamp: new Date().toISOString()
    }));
  });
}