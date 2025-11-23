// PromotionController.ts - Nigerian Promotion Analysis API
import { DatabaseService } from '../services/DatabaseService';
import { GradingService } from '../services/GradingService';
import { PromotionService } from '../services/PromotionService';
import { 
  createSuccessResponse, 
  createErrorResponse, 
  asyncHandler,
  NotFoundError 
} from '../utils/errors';
import { Env, GradeLevel } from '../types';

export class PromotionController {
  private db: DatabaseService;
  private promotionService: PromotionService;

  constructor(env: any) {
    this.db = new DatabaseService(env);
    this.promotionService = new PromotionService(env);
  }

  // REMOVED: Manual promotion calculation endpoints
  // Promotions are now calculated automatically when assessments are recorded in final weeks
  // This ensures immediate processing without requiring manual intervention

  /**
   * Get promotion statistics for term
   * GET /api/v1/promotions/statistics/:termId
   */
  getPromotionStatistics = asyncHandler(async (c: any) => {
    const termId = c.req.param('termId');
    const gradeLevel = c.req.query('gradeLevel') as GradeLevel;

    if (!termId) {
      return c.json(createErrorResponse('termId is required'), 400);
    }

    const statistics = await this.promotionService.getPromotionStatistics(termId, gradeLevel);

    return c.json(createSuccessResponse({
      termId,
      gradeLevel: gradeLevel || 'all',
      ...statistics
    }, 'Promotion statistics retrieved successfully'));
  });

  /**
   * Get promotion preview (eligibility check)
   * GET /api/v1/promotions/preview/:studentId/:termId
   */
  getPromotionPreview = asyncHandler(async (c: any) => {
    const studentId = c.req.param('studentId');
    const termId = c.req.param('termId');

    if (!studentId || !termId) {
      return c.json(createErrorResponse('studentId and termId are required'), 400);
    }

    const preview = await this.promotionService.getPromotionPreview(studentId, termId);

    // Get student details
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError('Student');
    }

    return c.json(createSuccessResponse({
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      ...preview
    }, 'Promotion preview retrieved successfully'));
  });

  /**
   * Get detailed promotion analysis
   * GET /api/v1/promotions/analysis/:studentId/:termId
   */
  getPromotionAnalysis = asyncHandler(async (c: any) => {
    const studentId = c.req.param('studentId');
    const termId = c.req.param('termId');

    if (!studentId || !termId) {
      return c.json(createErrorResponse('studentId and termId are required'), 400);
    }

    // Get full promotion result
    const promotionResult = await this.promotionService.calculatePromotion(studentId, termId);
    
    // Get student details
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new NotFoundError('Student');
    }

    // Get term details
    const term = await this.db.getTerm(termId);
    
    // Get core subjects for analysis
    // Since all subjects are now core, get all subjects for the term
    const allSubjects = term ? await this.db.getSubjectsByTermId(term.id) : [];
    const coreSubjects = allSubjects.filter(s => s.gradeLevel.includes(student.gradeLevel));
    
    return c.json(createSuccessResponse({
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      term: {
        id: term?.id,
        name: term?.name
      },
      promotion: promotionResult,
      coreSubjectsRequired: coreSubjects.map(s => ({
        id: s.id,
        name: s.name
      })),
      analysis: {
        strengths: promotionResult.coreSubjectsStatus.filter(cs => cs.passed).map(cs => cs.subjectName),
        weaknesses: promotionResult.coreSubjectsStatus.filter(cs => !cs.passed).map(cs => cs.subjectName),
        improvementAreas: promotionResult.recommendations.filter(r => 
          r.includes('Focus') || r.includes('Improve') || r.includes('extra')
        )
      }
    }, 'Promotion analysis retrieved successfully'));
  });

  /**
   * Get class promotion summary
   * GET /api/v1/promotions/class-summary/:termId/:gradeLevel
   */
  getClassPromotionSummary = asyncHandler(async (c: any) => {
    const termId = c.req.param('termId');
    const gradeLevel = c.req.param('gradeLevel') as GradeLevel;

    if (!termId || !gradeLevel) {
      return c.json(createErrorResponse('termId and gradeLevel are required'), 400);
    }

    // Get statistics
    const statistics = await this.promotionService.getPromotionStatistics(termId, gradeLevel);
    
    // Get all class results
    const classResults = await this.db.getClassResults(termId, gradeLevel);
    
    // Get subject performance analysis
    const subjectTotals = [];
    for (const result of classResults) {
      const totals = await this.db.getStudentSubjectTotals(result.studentId, termId);
      subjectTotals.push(...totals);
    }

    // Group by subject and calculate averages
    const subjectPerformance: Record<string, { 
      totalScore: number, 
      count: number, 
      passCount: number 
    }> = {};

    for (const total of subjectTotals) {
      if (!subjectPerformance[total.subjectId]) {
        subjectPerformance[total.subjectId] = { 
          totalScore: 0, 
          count: 0, 
          passCount: 0 
        };
      }
      subjectPerformance[total.subjectId].totalScore += total.percentage;
      subjectPerformance[total.subjectId].count += 1;
      if (total.passStatus) {
        subjectPerformance[total.subjectId].passCount += 1;
      }
    }

    // Calculate subject averages
    const subjectAnalysis = [];
    for (const [subjectId, perf] of Object.entries(subjectPerformance)) {
      const subject = await this.db.getSubject(subjectId);
      subjectAnalysis.push({
        subjectId,
        subjectName: subject?.name || 'Unknown Subject',
        averageScore: Math.round((perf.totalScore / perf.count) * 100) / 100,
        passRate: Math.round((perf.passCount / perf.count) * 100 * 100) / 100,
        totalStudents: perf.count
      });
    }

    return c.json(createSuccessResponse({
      termId,
      gradeLevel,
      statistics,
      subjectPerformance: subjectAnalysis.sort((a, b) => b.averageScore - a.averageScore),
      topPerformers: classResults.slice(0, 5).map(result => ({
        studentId: result.studentId,
        overallAverage: result.overallAverage,
        classPosition: result.classPosition
      }))
    }, 'Class promotion summary retrieved successfully'));
  });

  /**
   * Health check for promotion service
   * GET /api/v1/promotions/health
   */
  healthCheck = asyncHandler(async (c: any) => {
    const termResultsCount = await this.db.getTableRowCount('term_results');
    const subjectTotalsCount = await this.db.getTableRowCount('subject_totals');

    return c.json(createSuccessResponse({
      status: 'healthy',
      termResults: termResultsCount,
      subjectTotals: subjectTotalsCount,
      timestamp: new Date().toISOString()
    }));
  });
}