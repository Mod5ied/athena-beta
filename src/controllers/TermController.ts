// TermController.ts - Term Management API
import { DatabaseService } from '../services/DatabaseService';
import { 
  createSuccessResponse, 
  createErrorResponse, 
  asyncHandler,
  NotFoundError 
} from '../utils/errors';
import { 
  validateCreateTermRequest 
} from '../utils/validation';
import { generateId } from '../utils/helpers';
import { Env, CreateTermRequest } from '../types';

export class TermController {
  private db: DatabaseService;

  constructor(db: DatabaseService) {
    this.db = db;
  }

  /**
   * Create new term with subjects
   * POST /api/v1/terms
   */
  createTerm = asyncHandler(async (c: any) => {
    const request: CreateTermRequest = await c.req.json();

    // Validate request
    const validation = validateCreateTermRequest(request);
    if (!validation.valid) {
      return c.json(createErrorResponse('Validation failed: ' + 
        validation.errors.map(e => `${e.field}: ${e.message}`).join(', ')
      ), 400);
    }

    // Check if school exists
    const school = await this.db.getSchoolById(request.schoolId);
    if (!school) {
      return c.json(createErrorResponse('School not found'), 404);
    }

    try {
      // Create the term first
      const term = await this.db.createTerm({
        schoolId: request.schoolId,
        name: request.name.trim(),
        startDate: request.startDate,
        endDate: request.endDate,
        currentWeek: 1,
        totalWeeks: request.totalWeeks,
        status: 'active',
        academicYear: request.academicYear,
        subjects: [] // Will be populated after creating subjects
      });

      // Create subjects for this term
      const createdSubjects = [];
      for (const subjectRequest of request.subjects) {
        const subject = await this.db.createSubject({
          schoolId: request.schoolId,
          termId: term.id,
          name: subjectRequest.name.trim(),
          gradeLevel: subjectRequest.gradeLevel
        });
        createdSubjects.push(subject);
      }

      // Update term with simplified subject data (name and gradeLevel array only)
      const simplifiedSubjects = createdSubjects.map(subject => ({
        name: subject.name,
        gradeLevel: subject.gradeLevel
      }));
      
      const updatedTerm = await this.db.updateTerm(term.id, {
        subjects: simplifiedSubjects
      });

      return c.json(createSuccessResponse({
        term: updatedTerm
      }, 'Term and subjects created successfully'));

    } catch (error) {
      console.error('Error creating term with subjects:', error);
      return c.json(createErrorResponse('Failed to create term with subjects'), 500);
    }
  });

  /**
   * Get all terms
   * GET /api/v1/terms
   */
  getAllTerms = asyncHandler(async (c: any) => {
    const terms = await this.db.listTerms();

    return c.json(createSuccessResponse({
      totalTerms: terms.length,
      terms
    }, 'Terms retrieved successfully'));
  });

  /**
   * Get term by ID
   * GET /api/v1/terms/:id
   */
  getTerm = asyncHandler(async (c: any) => {
    const termId = c.req.param('id');

    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    return c.json(createSuccessResponse(term, 'Term retrieved successfully'));
  });

  /**
   * Get active term
   * GET /api/v1/terms/active
   */
  getActiveTerm = asyncHandler(async (c: any) => {
    const term = await this.db.getActiveTerm();
    if (!term) {
      return c.json(createErrorResponse('No active term found'), 404);
    }

    return c.json(createSuccessResponse(term, 'Active term retrieved successfully'));
  });

  /**
   * Get active term for specific school
   * GET /api/v1/terms/active/school/:schoolId
   */
  getActiveTermBySchool = asyncHandler(async (c: any) => {
    const schoolId = c.req.param('schoolId');

    if (!schoolId) {
      return c.json(createErrorResponse('School ID is required'), 400);
    }

    const term = await this.db.getActiveTermBySchool(schoolId);
    if (!term) {
      return c.json(createErrorResponse(`No active term found for school: ${schoolId}`), 404);
    }

    return c.json(createSuccessResponse(term, 'Active term for school retrieved successfully'));
  });

  /**
   * Update term week
   * PUT /api/v1/terms/:id/week
   */
  updateTermWeek = asyncHandler(async (c: any) => {
    const termId = c.req.param('id');
    const { currentWeek } = await c.req.json();

    // Verify term exists first
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    if (!currentWeek || currentWeek < 1 || currentWeek > term.totalWeeks) {
      return c.json(createErrorResponse(`Current week must be between 1 and ${term.totalWeeks}`), 400);
    }

    // Update term week
    await this.db.updateTermWeek(termId, currentWeek);

    const updatedTerm = await this.db.getTerm(termId);

    return c.json(createSuccessResponse(updatedTerm, 'Term week updated successfully'));
  });

  /**
   * Complete term (set status to completed)
   * PUT /api/v1/terms/:id/complete
   */
  completeTerm = asyncHandler(async (c: any) => {
    const termId = c.req.param('id');

    // Verify term exists
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    if (term.status === 'completed') {
      return c.json(createErrorResponse('Term is already completed'), 400);
    }

    // Update term status
    await this.db.completeTerm(termId);

    const updatedTerm = await this.db.getTerm(termId);

    return c.json(createSuccessResponse(updatedTerm, 'Term completed successfully'));
  });

  /**
   * Get term progress/statistics
   * GET /api/v1/terms/:id/progress
   */
  getTermProgress = asyncHandler(async (c: any) => {
    const termId = c.req.param('id');

    // Verify term exists
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    // Get assessment statistics (Firebase implementation)
    // TODO: Implement Firebase-based assessment statistics
    const assessmentStats: any[] = [];
    const activeStudents = 0;

    // Calculate week progress
    const weekProgress = {
      currentWeek: term.currentWeek,
      totalWeeks: term.totalWeeks,
      progressPercentage: Math.round((term.currentWeek / term.totalWeeks) * 100),
      weeksRemaining: term.totalWeeks - term.currentWeek
    };

    return c.json(createSuccessResponse({
      term,
      weekProgress,
      assessmentStatistics: assessmentStats,
      activeStudents: activeStudents,
      assessmentPhase: this.getAssessmentPhase(term.currentWeek, term.totalWeeks)
    }, 'Term progress retrieved successfully'));
  });

  /**
   * Health check for term service
   * GET /api/v1/terms/health
   */
  healthCheck = asyncHandler(async (c: any) => {
    const totalTerms = await this.db.getTableRowCount('terms');
    const activeTerm = await this.db.getActiveTerm();

    return c.json(createSuccessResponse({
      status: 'healthy',
      totalTerms,
      hasActiveTerm: !!activeTerm,
      activeTerm: activeTerm ? {
        id: activeTerm.id,
        name: activeTerm.name,
        currentWeek: activeTerm.currentWeek
      } : null,
      timestamp: new Date().toISOString()
    }));
  });

  /**
   * Helper method to determine assessment phase
   */
  private getAssessmentPhase(currentWeek: number, totalWeeks: number): string {
    if (currentWeek === 1) {
      return 'revision';
    } else if (currentWeek === 7) {
      return 'summative_tests';
    } else if (currentWeek === totalWeeks) {
      return 'final_revision';
    } else if (currentWeek >= 2 && currentWeek < totalWeeks && currentWeek !== 7) {
      return 'weekly_assessments';
    } else {
      return 'term_completed';
    }
  }
}