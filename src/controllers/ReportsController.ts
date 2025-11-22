// ReportsController.ts - Academic Reports API Endpoints
import { DatabaseService } from '../services/DatabaseService';
import { ReportsService } from '../services/ReportsService';
import { 
  createSuccessResponse, 
  createErrorResponse, 
  asyncHandler,
  NotFoundError,
} from '../utils/errors';
import { GradeLevel } from '../types';

export class ReportsController {
  private db: DatabaseService;
  private reportsService: ReportsService;

  constructor(db: DatabaseService, reportsService: ReportsService) {
    this.db = db;
    this.reportsService = reportsService;
  }

  /**
   * Generate comprehensive class sheet report
   * GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId
   */
  generateClassSheet = asyncHandler(async (c: any) => {
    const termId = c.req.param('termId');
    const gradeLevel = c.req.param('gradeLevel') as GradeLevel;
    const schoolId = c.req.param('schoolId');

    // Validate required parameters
    if (!schoolId) {
      return c.json(createErrorResponse('schoolId path parameter is required'), 400);
    }

    // Validate term exists
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new NotFoundError('Term');
    }

    // Validate grade level
    const validGradeLevels: GradeLevel[] = ['Basic_1', 'Basic_2', 'Basic_3', 'Basic_4', 'Basic_5', 'Basic_6'];
    if (!validGradeLevels.includes(gradeLevel)) {
      return c.json(createErrorResponse('Invalid grade level. Must be one of: ' + validGradeLevels.join(', ')), 400);
    }

    console.log(`✓ Generating class sheet report for ${gradeLevel}, term ${termId}, school ${schoolId}`);

    // Generate the comprehensive report
    const classSheet = await this.reportsService.generateClassSheet(termId, gradeLevel, schoolId);

    return c.json(createSuccessResponse(classSheet, 'Class sheet generated successfully'));
  });



  /**
   * Get class sheet in different formats
   * GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId/export
   * Query params: ?format=json|csv|pdf
   */
  exportClassSheet = asyncHandler(async (c: any) => {
    const termId = c.req.param('termId');
    const gradeLevel = c.req.param('gradeLevel') as GradeLevel;
    const schoolId = c.req.param('schoolId');
    const format = c.req.query('format') || 'json';

    // Generate the base report
    const classSheet = await this.reportsService.generateClassSheet(termId, gradeLevel, schoolId);

    switch (format.toLowerCase()) {
      case 'csv':
        const csvData = this.convertToCSV(classSheet);
        c.res.headers.set('Content-Type', 'text/csv');
        c.res.headers.set('Content-Disposition', `attachment; filename="class-sheet-${gradeLevel}-${termId}.csv"`);
        return c.text(csvData);

      case 'json':
      default:
        return c.json(createSuccessResponse(classSheet, 'Class sheet exported successfully'));
    }
  });

  /**
   * Convert class sheet to CSV format
   */
  private convertToCSV(classSheet: any): string {
    const headers = [
      'Student Name',
      ...classSheet.subjects.map((subject: string) => `${subject} (Weekly)`),
      ...classSheet.subjects.map((subject: string) => `${subject} (Summative)`),
      ...classSheet.subjects.map((subject: string) => `${subject} (Exam)`),
      ...classSheet.subjects.map((subject: string) => `${subject} (Total)`),
      'Term Total',
      'Brought Forward',
      'Cumulative',
      'Average',
      'Position',
      'Remarks'
    ];

    const rows = classSheet.students.map((student: any) => {
      const row = [student.name];
      
      // Add subject scores
      classSheet.subjects.forEach((subject: string) => {
        const grade = student.grades[subject] || { weekly: 0, summative: 0, exam: 0, total: 0 };
        row.push(grade.weekly, grade.summative, grade.exam, grade.total);
      });
      
      row.push(
        student.termTotal,
        student.broughtForward,
        student.cumulative,
        student.average,
        student.position,
        student.remarks
      );
      
      return row;
    });

    // Combine headers and rows
    const csvLines = [headers, ...rows];
    return csvLines.map(row => row.map((cell: any) => `"${cell}"`).join(',')).join('\n');
  }

  /**
   * Health check endpoint
   * GET /api/v1/reports/health
   */
  healthCheck = asyncHandler(async (c: any) => {
    // Test database connectivity and report readiness
    const termCount = await this.db.getTableRowCount('terms');
    const studentCount = await this.db.getTableRowCount('students');
    const subjectCount = await this.db.getTableRowCount('subjects');

    return c.json(createSuccessResponse({
      status: 'healthy',
      service: 'reports',
      database: 'connected',
      dataAvailability: {
        terms: termCount,
        students: studentCount,
        subjects: subjectCount,
        reportsReady: termCount > 0 && studentCount > 0 && subjectCount > 0
      },
      supportedFormats: ['json', 'csv'],
      reportTypes: ['class-sheet'],
      timestamp: new Date().toISOString()
    }));
  });
}