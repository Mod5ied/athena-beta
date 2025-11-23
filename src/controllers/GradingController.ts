// GradingController.ts - Nigerian Grading API Endpoints
import { DatabaseService } from '../services/DatabaseService';
import { GradingService } from '../services/GradingService';
import {
  createSuccessResponse,
  createErrorResponse,
  asyncHandler,
  NotFoundError,
} from '../utils/errors';
import {
  validateAssessmentRequest,
} from '../utils/validation';
import { getMaxPointsForAssessmentType } from '../utils/validation';
import { Env, RecordAssessmentRequest, NIGERIAN_GRADING_CONFIG } from '../types';

export class GradingController {
  private db: DatabaseService;
  private gradingService: GradingService;

  constructor(db: DatabaseService, gradingService: GradingService) {
    this.db = db;
    this.gradingService = gradingService;
  }

  /**
   * Record assessment score
   * POST /api/v1/grading/assessments/record
   */
  recordAssessment = asyncHandler(async (c: any) => {
    const request: RecordAssessmentRequest = await c.req.json();

    // Resolve subject ID: convert term-based ID to actual subject ID if needed
    let actualSubjectId = request.subjectId;
    
    // Check if this is a term-based subject ID (format: term_X_SubjectName)
    if (request.subjectId.startsWith('term_')) {
      // Extract subject name from term-based ID: term_0_Mathematics -> Mathematics
      const subjectName = request.subjectId
        .replace(/^term_\d+_/, '') // Remove term_X_ prefix
        .replace(/_/g, ' '); // Replace underscores with spaces
      
      // Find the actual subject by name in the term
      const termSubjects = await this.db.getSubjectsByTermId(request.termId);
      const matchingSubject = termSubjects.find(s => 
        s.name.toLowerCase() === subjectName.toLowerCase()
      );
      
      if (!matchingSubject) {
        return c.json(createErrorResponse(`Subject "${subjectName}" not found in term`), 400);
      }
      
      actualSubjectId = matchingSubject.id;
    }

    // Validate request (using actual subject ID)
    const validationRequest = { ...request, subjectId: actualSubjectId };
    const validation = validateAssessmentRequest(validationRequest);
    if (!validation.valid) {
      return c.json(createErrorResponse('Validation failed: ' +
        validation.errors.map(e => `${e.field}: ${e.message}`).join(', ')
      ), 400);
    }

    // Validate assessment schedule
    const scheduleValidation = await this.gradingService.validateAssessmentSchedule(
      request.studentId,
      actualSubjectId,
      request.termId,
      request.assessmentType,
      request.week
    );

    if (!scheduleValidation.valid) {
      return c.json(createErrorResponse(scheduleValidation.error!), 400);
    }

    // Record the assessment (using actual subject ID)
    const gradeRecord = await this.gradingService.recordAssessment(
      request.studentId,
      actualSubjectId,
      request.termId,
      request.assessmentType,
      request.score,
      request.week
    );

    return c.json(createSuccessResponse(gradeRecord, 'Assessment recorded successfully'));
  });

  /**
   * Record batch assessments for multiple subjects
   * POST /api/v1/grading/assessments/batch
   */
  recordBatchAssessments = asyncHandler(async (c: any) => {
    const request = await c.req.json();
    const { studentId, termId, assessmentType, week, subjects } = request;

    // Basic validation
    if (!studentId || !termId || !assessmentType || !subjects || !Array.isArray(subjects)) {
      return c.json(createErrorResponse('Missing required fields: studentId, termId, assessmentType, subjects'), 400);
    }

    if (subjects.length === 0) {
      return c.json(createErrorResponse('Subjects array cannot be empty'), 400);
    }

    // Validate each subject entry with assessment-specific score limits
    const maxPoints = getMaxPointsForAssessmentType(assessmentType);
    for (const subject of subjects) {
      if (!subject.subjectId || typeof subject.score !== 'number') {
        return c.json(createErrorResponse('Each subject must have subjectId and score'), 400);
      }
      if (subject.score < 0 || subject.score > maxPoints) {
        return c.json(createErrorResponse(
          `Score must be between 0 and ${maxPoints} for ${assessmentType} assessment`
        ), 400);
      }
    }

    // Early validation: Check week/term timing BEFORE processing subjects (performance optimization)
    if (week) {
      const term = await this.db.getTerm(termId);
      if (!term) {
        return c.json(createErrorResponse('Term not found'), 400);
      }

      if (term.status !== 'active') {
        return c.json(createErrorResponse('Cannot record assessments for inactive term'), 400);
      }

      if (assessmentType === 'weekly') {
        if (week < 2 || week >= NIGERIAN_GRADING_CONFIG.TERM.TOTAL_WEEKS || week === 7) {
          return c.json(createErrorResponse(
            `Weekly assessments allowed for weeks 2-${NIGERIAN_GRADING_CONFIG.TERM.TOTAL_WEEKS - 1}, excluding week 7 (summative week).`
          ), 400);
        }

        if (week > term.currentWeek) {
          return c.json(createErrorResponse(
            `Cannot record assessment for future week ${week}. Current week is ${term.currentWeek}.`
          ), 400);
        }
      }

      if (assessmentType === 'summative') {
        if (week !== 7) {
          return c.json(createErrorResponse(
            'Summative assessments must be recorded in week 7.'
          ), 400);
        }

        if (week > term.currentWeek) {
          return c.json(createErrorResponse(
            `Cannot record summative assessment for future week ${week}. Current week is ${term.currentWeek}.`
          ), 400);
        }
      }
    }

    const results = [];
    const errors = [];

    // Process each subject assessment (with individual subject validation)
    for (const subject of subjects) {
      try {
        // Validate each subject individually (especially for grade level compatibility)
        const subjectValidation = await this.gradingService.validateAssessmentSchedule(
          studentId,
          subject.subjectId,
          termId,
          assessmentType,
          week
        );

        // Skip subjects that are not available for the student's grade level (silent skip)
        if (!subjectValidation.valid) {
          // Check if it's a grade level incompatibility - skip silently
          if (subjectValidation.error?.includes('not available for grade level')) {
            continue; // Skip this subject without adding to errors
          }
          // For other validation errors, add to errors array
          errors.push({
            subjectId: subject.subjectId,
            error: subjectValidation.error!
          });
          continue;
        }

        // Record the assessment (validation passed)
        const gradeRecord = await this.gradingService.recordAssessment(
          studentId,
          subject.subjectId,
          termId,
          assessmentType,
          subject.score,
          week
        );

        results.push(gradeRecord);
      } catch (error: any) {
        errors.push({
          subjectId: subject.subjectId,
          error: error.message
        });
      }
    }

    const response = {
      successful: results.length,
      failed: errors.length,
      results,
      errors: errors.length > 0 ? errors : undefined
    };

    const message = errors.length > 0
      ? `Batch assessment completed with ${errors.length} errors`
      : 'All assessments recorded successfully';

    // AUTOMATIC CALCULATION: Trigger calculations if this is the last week of the term
    if (week && results.length > 0) {
      const term = await this.db.getTerm(termId);
      if (term && week === term.totalWeeks) {
        console.log(`🔄 Last week detected (week ${week}/${term.totalWeeks}). Triggering automatic calculations for student ${studentId}...`);

        try {
          // 1. Calculate subject totals for all subjects
          const student = await this.db.getStudent(studentId);
          if (student) {
            const allSubjects = await this.db.getSubjectsByGradeLevel(student.gradeLevel);
            for (const subject of allSubjects) {
              try {
                await this.gradingService.calculateSubjectTotal(studentId, subject.id, termId);
              } catch (error) {
                console.error(`Failed to calculate subject total for ${subject.name}:`, error);
              }
            }
          }

          // 2. Calculate term result
          await this.gradingService.calculateTermResult(studentId, termId);

          // 3. Calculate class rankings for the grade level
          if (student) {
            await this.gradingService.calculateClassRankings(termId, student.gradeLevel);
          }

          console.log(`✅ Automatic calculations completed for student ${studentId}`);
        } catch (error) {
          console.error(`❌ Error during automatic calculations:`, error);
          // Don't fail the request - calculations can be done manually later
        }
      }
    }

    return c.json(createSuccessResponse(response, message));
  });

  /**
   * Get student assessments for a term
   * GET /api/v1/grading/students/:studentId/assessments/:termId
   */
  getStudentAssessments = asyncHandler(async (c: any) => {
    const studentId = c.req.param('studentId');
    const termId = c.req.param('termId');

    // Verify student exists
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError('Student');
    }

    // Verify term exists
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    // Get assessments (returns { gradeRecords, subjectTotals })
    const assessments = await this.db.getStudentAssessments(studentId, termId);

    // Group by subject using gradeRecords with slim response
    const assessmentsBySubject: Record<string, any> = {};
    for (const assessment of assessments.gradeRecords) {
      if (!assessmentsBySubject[assessment.subjectId]) {
        const subject = await this.db.getSubject(assessment.subjectId);
        assessmentsBySubject[assessment.subjectId] = {
          subjectId: assessment.subjectId,
          subjectName: subject?.name || 'Unknown Subject',
          assessments: []
        };
      }

      // Only include essential fields for better performance
      assessmentsBySubject[assessment.subjectId].assessments.push({
        week: assessment.week,
        maxPoints: assessment.maxPoints,
        score: assessment.score
      });
    }

    return c.json(createSuccessResponse({
      studentId,
      studentName: student.name,
      termId,
      termName: term.name,
      subjects: Object.values(assessmentsBySubject)
    }, 'Student assessments retrieved successfully'));
  });

  /**
   * Calculate subject total
   * POST /api/v1/grading/subject-totals/calculate
   */
  calculateSubjectTotal = asyncHandler(async (c: any) => {
    const { studentId, subjectId, termId } = await c.req.json();

    if (!studentId || !subjectId || !termId) {
      return c.json(createErrorResponse('studentId, subjectId, and termId are required'), 400);
    }

    const subjectTotal = await this.gradingService.calculateSubjectTotal(
      studentId,
      subjectId,
      termId
    );

    return c.json(createSuccessResponse(subjectTotal, 'Subject total calculated successfully'));
  });

  /**
   * Get student subject totals for a term
   * GET /api/v1/grading/subject-totals/:studentId/:termId
   */
  getStudentSubjectTotals = asyncHandler(async (c: any) => {
    const studentId = c.req.param('studentId');
    const termId = c.req.param('termId');

    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);

    // Get subject names
    const enrichedTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedTotals.push({
        ...total,
        subjectName: subject?.name || 'Unknown Subject'
      });
    }

    return c.json(createSuccessResponse({
      studentId,
      termId,
      totalSubjects: enrichedTotals.length,
      subjectTotals: enrichedTotals
    }, 'Subject totals retrieved successfully'));
  });

  /**
   * Calculate term result for student
   * POST /api/v1/grading/term-results/calculate
   */
  calculateTermResult = asyncHandler(async (c: any) => {
    const { studentId, termId } = await c.req.json();

    if (!studentId || !termId) {
      return c.json(createErrorResponse('studentId and termId are required'), 400);
    }

    const termResult = await this.gradingService.calculateTermResult(studentId, termId);

    return c.json(createSuccessResponse(termResult, 'Term result calculated successfully'));
  });

  /**
   * Calculate class rankings
   * POST /api/v1/grading/class-rankings/calculate
   */
  calculateClassRankings = asyncHandler(async (c: any) => {
    const { termId, gradeLevel } = await c.req.json();

    if (!termId || !gradeLevel) {
      return c.json(createErrorResponse('termId and gradeLevel are required'), 400);
    }

    await this.gradingService.calculateClassRankings(termId, gradeLevel);

    return c.json(createSuccessResponse(
      { termId, gradeLevel },
      'Class rankings updated successfully'
    ));
  });

  /**
   * Get class results with rankings
   * GET /api/v1/grading/class-results/:termId
   */
  getClassResults = asyncHandler(async (c: any) => {
    const termId = c.req.param('termId');
    const gradeLevel = c.req.query('gradeLevel');

    const results = await this.db.getClassResults(termId, gradeLevel as any);

    // Enrich with student names
    const enrichedResults = [];
    for (const result of results) {
      const student = await this.db.getStudent(result.studentId);
      enrichedResults.push({
        ...result,
        studentName: student?.name || 'Unknown Student'
      });
    }

    return c.json(createSuccessResponse({
      termId,
      gradeLevel,
      totalStudents: enrichedResults.length,
      results: enrichedResults
    }, 'Class results retrieved successfully'));
  });

  /**
   * Get individual term result
   * GET /api/v1/grading/term-results/:studentId/:termId
   */
  getTermResult = asyncHandler(async (c: any) => {
    const studentId = c.req.param('studentId');
    const termId = c.req.param('termId');

    const termResult = await this.db.getTermResult(studentId, termId);
    if (!termResult) {
      throw new NotFoundError('Term result');
    }

    // Get student and term details
    const student = await this.db.getStudent(studentId);
    const term = await this.db.getTerm(termId);
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);

    // Enrich subject totals with subject names
    const enrichedSubjectTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedSubjectTotals.push({
        ...total,
        subjectName: subject?.name || 'Unknown Subject'
      });
    }

    return c.json(createSuccessResponse({
      ...termResult,
      studentName: student?.name || 'Unknown Student',
      termName: term?.name || 'Unknown Term',
      subjectTotals: enrichedSubjectTotals
    }, 'Term result retrieved successfully'));
  });

  /**
   * Health check endpoint
   * GET /api/v1/grading/health
   */
  healthCheck = asyncHandler(async (c: any) => {
    // Test database connectivity
    const studentCount = await this.db.getTableRowCount('students');
    const subjectCount = await this.db.getTableRowCount('subjects');
    const termCount = await this.db.getTableRowCount('terms');

    return c.json(createSuccessResponse({
      status: 'healthy',
      database: 'connected',
      tables: {
        students: studentCount,
        subjects: subjectCount,
        terms: termCount
      },
      timestamp: new Date().toISOString()
    }));
  });
}
