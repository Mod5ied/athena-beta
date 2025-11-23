// index.ts - SchoolPilot Athena-Beta Main Application
// Nigerian Grading System - Cloudflare Worker

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { prettyJSON } from 'hono/pretty-json';
import { compressionMiddleware } from './middleware/compression';
import { OCRService } from './services/OCRService';
import { GradingService } from './services/GradingService';
import { ReportsService } from './services/ReportsService';
import { OCRController } from './controllers/OCRController';
import { DatabaseService } from './services/DatabaseService';
import { TermController } from './controllers/TermController';
import { SchoolController } from './controllers/SchoolController';
import { GradingController } from './controllers/GradingController';
import { StudentController } from './controllers/StudentController';
import { PromotionController } from './controllers/PromotionController';
import { ReportsController } from './controllers/ReportsController';
import { createSuccessResponse, createErrorResponse, handleError } from './utils/errors';
import { Env } from './types';

// Create Hono app with environment bindings
const app = new Hono<{ Bindings: Env }>();

// Middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));
// Note: Removed prettyJSON() and added compression middleware to reduce payload size
// compressionMiddleware removes whitespace from JSON responses for smaller payloads
app.use('*', compressionMiddleware);

// Global error handler
app.onError((error, c) => {
  const errorResponse = handleError(error);
  const status = (error as any).statusCode || 500;
  return c.json(errorResponse, { status });
});

// Initialize services and controllers
let ocrService: OCRService;
let dbService: DatabaseService;
let ocrController: OCRController;
let termController: TermController;
let gradingService: GradingService;
let reportsService: ReportsService;
let schoolController: SchoolController;
let gradingController: GradingController;
let studentController: StudentController;
let promotionController: PromotionController;
let reportsController: ReportsController;

// Initialize services middleware
app.use('*', async (c, next) => {
  if (!dbService) {
    dbService = new DatabaseService(c.env);
    gradingService = new GradingService(c.env);
    reportsService = new ReportsService(dbService, gradingService);
    ocrService = new OCRService(c.env);
    studentController = new StudentController(dbService);
    termController = new TermController(dbService);
    promotionController = new PromotionController(c.env);
    gradingController = new GradingController(dbService, gradingService);
    reportsController = new ReportsController(dbService, reportsService);
    schoolController = new SchoolController(dbService);
    ocrController = new OCRController(ocrService);
  }
  await next();
});

// Root endpoint - Service information
app.get('/', (c) => {
  return c.json(createSuccessResponse({
    service: 'SchoolPilot Athena-Beta',
    description: 'Nigerian Grading System - Multi-Tenant Firebase Implementation',
    version: '1.0.0',
    environment: c.env.ENVIRONMENT || 'development',
    features: [
      'Multi-tenant school management',
      'Flexible Nigerian term structure (10-13 weeks)',
      'Week 7 summative tests',
      'Weighted assessment calculation (60% + 20% + 20%)',
      '40% pass mark promotion system',
      'Real-time grade calculations',
      'Class rankings and statistics',
      'Batch student creation',
      'OCR-powered student registration from documents',
      'Cloudflare Workers AI integration',
      'Term date validation per school',
      'Promotion analysis and recommendations'
    ],
    timestamp: new Date().toISOString()
  }));
});

// Health check endpoint
app.get('/health/check', (c) => {
  return c.json(createSuccessResponse({
    status: 'healthy',
    service: 'athena-beta',
    database: 'connected',
    timestamp: new Date().toISOString()
  }));
});

// API Documentation endpoint
app.get('/api', (c) => {
  return c.json(createSuccessResponse({
    title: 'SchoolPilot Athena-Beta API',
    version: 'v1',
    baseUrl: '/api/v1',
    activeEndpoints: {
      schools: [
        'GET /api/v1/schools - List all schools ✅ ACTIVE',
        'POST /api/v1/schools - Create new school ❌ UNUSED',
        // 'GET /api/v1/schools/:id - Get school details ❌ UNUSED',
        // 'PUT /api/v1/schools/:id - Update school ❌ UNUSED',
        // 'GET /api/v1/schools/:id/stats - School statistics ❌ UNUSED',
        // 'POST /api/v1/schools/validate-term-date - Validate term start date ❌ UNUSED'
      ],
      students: [
        // 'GET /api/v1/students - List all students ❌ UNUSED',
        // 'POST /api/v1/students - Create new student ❌ UNUSED',
        'POST /api/v1/students/batch - Create multiple students ✅ ACTIVE',
        'GET /api/v1/students/:id - Get student details ✅ ACTIVE',
        // 'GET /api/v1/students/grade/:gradeLevel - Get students by grade ❌ UNUSED',
        'GET /api/v1/students/school/:schoolId - Get students by school (minimal fields) ✅ ACTIVE'
        // 'GET /api/v1/students/:id/summary/:termId - Student academic summary ❌ UNUSED'
      ],
      terms: [
        // 'GET /api/v1/terms - List all terms ❌ UNUSED',
        'POST /api/v1/terms - Create new term with subjects ✅ ACTIVE',
        // 'GET /api/v1/terms/:id - Get term details ❌ UNUSED',
        'GET /api/v1/terms/active - Get active term ✅ ACTIVE',
        'GET /api/v1/terms/active/school/:schoolId - Get active term for specific school ✅ ACTIVE',
        'PUT /api/v1/terms/:id/week - Update term week  AcTIVE',
        // 'GET /api/v1/terms/:id/progress - Term progress statistics ❌ UNUSED'
      ],
      subjects: [
        // 'GET /api/v1/subjects?schoolId=:schoolId - List all subjects (optionally filtered by school) ❌ UNUSED',
        // 'GET /api/v1/subjects/grade/:gradeLevel?schoolId=:schoolId - Get subjects by grade (optionally filtered by school) ❌ UNUSED'
      ],
      grading: [
        'POST /api/v1/grading/assessments/record - Record assessment score ✅ ACTIVE',
        // 'POST /api/v1/grading/assessments/batch - Record batch assessments for multiple subjects ❌ UNUSED',
        'GET /api/v1/grading/students/:studentId/assessments/:termId - Student assessments ❌ UNUSED',
        // 'POST /api/v1/grading/subject-totals/calculate - Calculate subject total ❌ UNUSED',
        // 'GET /api/v1/grading/subject-totals/:studentId/:termId - Student subject totals ❌ UNUSED',
        // 'GET /api/v1/grading/term-results/:studentId/:termId - Get term result ❌ UNUSED',
        // 'GET /api/v1/grading/class-results/:termId - Get class results ❌ UNUSED'
      ],
      promotions: [
        // 'AUTOMATIC - Promotion calculations triggered when assessments recorded in final weeks ❌ UNUSED',
        // 'GET /api/v1/promotions/statistics/:termId - Promotion statistics ❌ UNUSED',
        // 'GET /api/v1/promotions/preview/:studentId/:termId - Promotion preview ❌ UNUSED',
        // 'GET /api/v1/promotions/analysis/:studentId/:termId - Detailed promotion analysis ❌ UNUSED',
        // 'GET /api/v1/promotions/class-summary/:termId/:gradeLevel - Class promotion summary ❌ UNUSED'
      ],
      ocr: [
        'POST /api/v1/ocr/student-list - Extract student names from compressed image ✅ ACTIVE'
      ],
      reports: [
        'GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId - Generate comprehensive class sheet (auto-calculates term results for students with complete assessments) ✅ ACTIVE'
        // 'GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId/export - Export class sheet in different formats ❌ UNUSED'
      ]
    },
    totalActiveEndpoints: 10,
    note: 'Only endpoints marked with ✅ ACTIVE are currently implemented and available for use. Unused endpoints are commented out to keep the codebase lean.',
    nigerianGradingSystem: {
      termStructure: 'Flexible 10-13 weeks (Week 1: Revision, Week 7: Summative tests, Last week: Final revision)',
      assessmentWeights: 'Weekly: 60%, Summative: 20%, Exam: 20%',
      gradeScale: 'A: 70-100%, B: 60-69%, C: 50-59%, D: 40-49%, F: 0-39%',
      passmark: '40% minimum per subject',
      promotion: 'Pass 5+ subjects, 40%+ average, all core subjects passed'
    }
  }));
});

// =================== SCHOOL ROUTES ===================
app.route('/api/v1/schools', new Hono<{ Bindings: Env }>()
  .get('/', (c) => schoolController.getAllSchools(c)) // USED by useSchools hook
  .post('/', (c) => schoolController.createSchool(c))
  // UNUSED: Not called by athena-client
  // .get('/health', (c) => schoolController.healthCheck(c))
  // .get('/:id', (c) => schoolController.getSchool(c))
  // .put('/:id', (c) => schoolController.updateSchool(c))
  // .get('/:id/stats', (c) => schoolController.getSchoolStats(c))
  // .post('/validate-term-date', (c) => schoolController.validateTermStartDate(c))
);

// =================== STUDENT ROUTES ===================
app.route('/api/v1/students', new Hono<{ Bindings: Env }>()
  // UNUSED: Not called by athena-client
  // .get('/', (c) => studentController.getAllStudents(c))
  // .post('/', (c) => studentController.createStudent(c))
  .post('/batch', (c) => studentController.createStudentsBatch(c)) // USED by useCreateStudentsBatch hook
  // UNUSED: Not called by athena-client
  // .get('/health', (c) => studentController.healthCheck(c))
  // .get('/grade/:gradeLevel', (c) => studentController.getStudentsByGrade(c))
  .get('/school/:schoolId', (c) => studentController.getStudentsBySchool(c)) // USED by useStudentsForDropdown hook
  // UNUSED: Not called by athena-client
  // .get('/:id/summary/:termId', (c) => studentController.getStudentSummary(c))
  .get('/:id', (c) => studentController.getStudent(c)) // USED by useStudent hook
);

// =================== TERM ROUTES ===================
app.route('/api/v1/terms', new Hono<{ Bindings: Env }>()
  // UNUSED: Not called by athena-client
  // .get('/', (c) => termController.getAllTerms(c))
  .post('/', (c) => termController.createTerm(c)) // ACTIVE - Create term with subjects
  // .get('/health', (c) => termController.healthCheck(c))
  .get('/active', (c) => termController.getActiveTerm(c)) // USED by useActiveTerm hook
  .get('/active/school/:schoolId', (c) => termController.getActiveTermBySchool(c)) // USED by useActiveTermBySchool hook
  // UNUSED: Not called by athena-client
  // .get('/:id', (c) => termController.getTerm(c))
  .put('/:id/week', (c) => termController.updateTermWeek(c))
  // .put('/:id/complete', (c) => termController.completeTerm(c))
  // .get('/:id/progress', (c) => termController.getTermProgress(c))
);

// =================== SUBJECT ROUTES ===================
// UNUSED: Not called by athena-client hooks
// app.get('/api/v1/subjects', async (c) => {
//   const gradeLevel = c.req.query('gradeLevel');
//   const schoolId = c.req.query('schoolId');
//   
//   let subjects = gradeLevel 
//     ? await dbService.getSubjectsByGradeLevel(gradeLevel as any)
//     : await dbService.listSubjects();

//   // Filter by school if schoolId is provided
//   if (schoolId) {
//     subjects = subjects.filter(subject => subject.schoolId === schoolId);
//   }

//   return c.json(createSuccessResponse({
//     gradeLevel: gradeLevel || 'all',
//     schoolId: schoolId || 'all',
//     totalSubjects: subjects.length,
//     subjects
//   }, 'Subjects retrieved successfully'));
// });

// app.get('/api/v1/subjects/grade/:gradeLevel', async (c) => {
//   const gradeLevel = c.req.param('gradeLevel');
//   const schoolId = c.req.query('schoolId');
//   
//   let subjects = await dbService.getSubjectsByGradeLevel(gradeLevel as any);
//   
//   // Filter by school if schoolId is provided
//   if (schoolId) {
//     subjects = subjects.filter(subject => subject.schoolId === schoolId);
//   }

//   return c.json(createSuccessResponse({
//     gradeLevel,
//     schoolId: schoolId || 'all',
//     totalSubjects: subjects.length,
//     subjects
//   }, 'Subjects retrieved successfully'));
// });

// =================== GRADING ROUTES ===================
app.route('/api/v1/grading', new Hono<{ Bindings: Env }>()
  // UNUSED: Not called by athena-client
  // .get('/health', (c) => gradingController.healthCheck(c))
  .post('/assessments/record', (c) => gradingController.recordAssessment(c)) // USED by useRecordAssessment hook
  // UNUSED: Not called by athena-client
  // .post('/assessments/batch', (c) => gradingController.recordBatchAssessments(c))
  .get('/students/:studentId/assessments/:termId', (c) => gradingController.getStudentAssessments(c))
  // .post('/subject-totals/calculate', (c) => gradingController.calculateSubjectTotal(c))
  // .get('/subject-totals/:studentId/:termId', (c) => gradingController.getStudentSubjectTotals(c))
  // .get('/term-results/:studentId/:termId', (c) => gradingController.getTermResult(c))
  // .post('/class-rankings/calculate', (c) => gradingController.calculateClassRankings(c))
  // .get('/class-results/:termId', (c) => gradingController.getClassResults(c))
);

// =================== PROMOTION ROUTES ===================
// Note: Promotion calculations are now automatic when assessments are recorded in final weeks
// UNUSED: Not called by athena-client hooks
// app.route('/api/v1/promotions', new Hono<{ Bindings: Env }>()
//   .get('/health', (c) => promotionController.healthCheck(c))
//   .get('/statistics/:termId', (c) => promotionController.getPromotionStatistics(c))
//   .get('/preview/:studentId/:termId', (c) => promotionController.getPromotionPreview(c))
//   .get('/analysis/:studentId/:termId', (c) => promotionController.getPromotionAnalysis(c))
//   .get('/class-summary/:termId/:gradeLevel', (c) => promotionController.getClassPromotionSummary(c))
// );

// =================== OCR ROUTES ===================
app.route('/api/v1/ocr', new Hono<{ Bindings: Env }>()
  .post('/student-list', (c) => ocrController.processStudentList(c)) // USED by useOCR hook
);

// =================== REPORTS ROUTES ===================
// API Call: GET /api/v1/reports/class-sheet/:termId/:gradeLevel/:schoolId
// Process:
//   - Gets students in the specified grade level for the specific school
//   - Checks each student for assessment completion (≥70% of subjects)
//   - For students with complete assessments:
//     - Checks if term result exists
//     - If not, auto-calculates using GradingService
//   - Only includes students with complete assessments in the report
// Result: Class sheet with all students who have sufficient assessment data
app.route('/api/v1/reports', new Hono<{ Bindings: Env }>()
  .get('/class-sheet/:termId/:gradeLevel/:schoolId', (c) => reportsController.generateClassSheet(c)) // USED by useClassReport hook
  // UNUSED: Not called by athena-client
  // .get('/class-sheet/:termId/:gradeLevel/:schoolId/export', (c) => reportsController.exportClassSheet(c))
);

// =================== UTILITY ROUTES ===================

// Database statistics
// UNUSED: Not called by athena-client hooks
// app.get('/api/v1/stats', async (c) => {
//   const schools = await dbService.getTableRowCount('schools');
//   const students = await dbService.getTableRowCount('students');
//   const subjects = await dbService.getTableRowCount('subjects');
//   const terms = await dbService.getTableRowCount('terms');

//   return c.json(createSuccessResponse({
//     database: {
//       schools,
//       students,
//       subjects,
//       terms
//     },
//     totalRecords: schools + students + subjects + terms,
//     timestamp: new Date().toISOString()
//   }));
// });

// Nigerian grading system configuration
// UNUSED: Not called by athena-client hooks
// app.get('/api/v1/config/nigerian-system', (c) => {
//   return c.json(createSuccessResponse({
//     termStructure: {
//       flexibleWeeks: '10-13 weeks per term',
//       revisionWeeks: 'Week 1 and last week of term',
//       weeklyAssessmentWeeks: 'Weeks 2 to (totalWeeks-1), excluding week 7',
//       summativeWeek: 7
//     },
//     assessmentWeights: {
//       weekly: '60%',
//       summative: '20%',
//       exam: '20%'
//     },
//     maxPoints: {
//       weekly: 5,
//       summative: 20,
//       exam: 20
//     },
//     gradeScale: {
//       A: { min: 70, max: 100, description: 'Distinction' },
//       B: { min: 60, max: 69, description: 'Credit' },
//       C: { min: 50, max: 59, description: 'Pass' },
//       D: { min: 40, max: 49, description: 'Pass' },
//       F: { min: 0, max: 39, description: 'Fail' }
//     },
//     promotionCriteria: {
//       passmark: '40% per subject',
//       minimumSubjects: 5,
//       minimumAverage: '40%',
//       coreSubjectsRequired: ['English Language', 'Mathematics', 'Basic Science']
//     },
//     gradeLevels: ['Basic_1', 'Basic_2', 'Basic_3', 'Basic_4', 'Basic_5', 'Basic_6']
//   }, 'Nigerian grading system configuration'));
// });

// 404 handler
app.notFound((c) => {
  return c.json(createErrorResponse('Endpoint not found', 'NOT_FOUND'), 404);
});

// Export the app
export default app;