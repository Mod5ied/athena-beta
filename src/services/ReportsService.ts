// ReportsService.ts - Lean Reports Using Existing Endpoints
import { DatabaseService } from './DatabaseService';
import { GradingService } from './GradingService';
import { GradingController } from '../controllers/GradingController';
import { Env, GradeLevel } from '../types';

export interface ClassSheetStudent {
  id: string;
  name: string;
  grades: Record<string, {
    weekly: number;
    summative: number;
    exam: number;
    total: number;
  }>;
  termTotal: number;
  broughtForward: number;
  cumulative: number;
  average: number;
  position: string; // Format: "1st", "2nd", "3rd", etc.
  remarks: string;
}

export interface ClassSheetResponse {
  class: string;
  term: string;
  session: string;
  subjects: string[];
  students: ClassSheetStudent[];
  classStats: {
    totalStudents: number;
    passedStudents: number;
    failedStudents: number;
    classAverage: number;
    highestScore: number;
    lowestScore: number;
  };
}

export class ReportsService {
  private db: DatabaseService;
  private gradingService: GradingService;
  private gradingController: GradingController;

  constructor(db: DatabaseService, gradingService: GradingService) {
    this.db = db;
    this.gradingService = gradingService;
    this.gradingController = new GradingController(db, gradingService);
  }

  /**
   * Generate comprehensive class sheet using existing grading endpoints
   */
  async generateClassSheet(termId: string, gradeLevel: GradeLevel, schoolId: string): Promise<ClassSheetResponse> {
    console.log(`✓ Generating class sheet for ${gradeLevel}, term ${termId}`);

    // 1. Get term details
    const term = await this.db.getTerm(termId);
    if (!term) {
      throw new Error('✕ Term not found');
    }

    // 2. Use existing endpoint to get class results with positions and rankings
    const classResultsResponse = await this.getClassResults(termId, gradeLevel, schoolId);
    const classResults = classResultsResponse.data.results;
    console.log(`✓ Found ${classResults.length} class results with positions`);

    // 3. Build student data and collect subjects from actual assessment data
    const classSheetStudents: ClassSheetStudent[] = [];
    const subjectNamesSet = new Set<string>();

    for (const classResult of classResults) {
      try {
        // Use existing endpoints to get detailed student data
        const subjectTotalsResponse = await this.getStudentSubjectTotals(classResult.studentId, termId);
        const assessmentsResponse = await this.getStudentAssessments(classResult.studentId, termId);

        // Collect subject names from assessments
        assessmentsResponse.data.subjects?.forEach((subject: any) => {
          if (subject.subjectName) {
            subjectNamesSet.add(subject.subjectName);
          }
        });

        const studentData = await this.buildStudentFromExistingData(
          classResult,
          subjectTotalsResponse.data,
          assessmentsResponse.data
        );

        classSheetStudents.push(studentData);
      } catch (error) {
        console.error(`✕ Error building data for student ${classResult.studentId}:`, error);
        // Continue with other students
      }
    }

    const subjectNames = Array.from(subjectNamesSet);
    console.log(`✓ Found ${subjectNames.length} subjects from student assessments`);

    // 4. Calculate proper class positions based on termTotal
    this.calculateClassPositions(classSheetStudents);
    console.log(`✓ Calculated class positions for ${classSheetStudents.length} students`);

    // 5. Calculate class statistics
    const classStats = this.calculateClassStatistics(classSheetStudents);

    console.log(`✓ Class sheet generated successfully for ${classSheetStudents.length} students`);

    return {
      class: gradeLevel,
      term: term.name,
      session: '2024/2025',
      subjects: subjectNames,
      students: classSheetStudents,
      classStats
    };
  }

  /**
   * Build student data from existing endpoint responses
   */
  private async buildStudentFromExistingData(
    classResult: any,
    subjectTotalsData: any,
    assessmentsData: any
  ): Promise<ClassSheetStudent> {

    // Build grades object with detailed breakdown using subjects from assessments
    const grades: Record<string, any> = {};
    let termTotal = 0;

    // Iterate through subjects from assessments data
    const subjects = assessmentsData.subjects || [];

    for (const subjectData of subjects) {
      // Find subject total from existing data
      const subjectTotal = subjectTotalsData.subjectTotals?.find((st: any) => st.subjectId === subjectData.subjectId);

      // Calculate component scores from assessments
      const weekly = this.calculateWeeklyFromAssessments(subjectData.assessments || []);
      const summative = this.getSummativeFromAssessments(subjectData.assessments || []);
      const exam = this.getExamFromAssessments(subjectData.assessments || []);
      const total = subjectTotal?.totalScore || 0;

      grades[subjectData.subjectName] = {
        weekly,
        summative,
        exam,
        total
      };

      termTotal += total;
    }

    // Use data from class result (position will be calculated later based on termTotal)
    const average = Math.round((classResult.overallAverage || 0) * 10) / 10;
    const position = ""; // Will be calculated after all students are processed
    const remarks = await this.getRemarks(classResult, assessmentsData.termName);

    // For now, set brought forward to 0 (can be enhanced later if needed)
    const broughtForward = Math.round(0 * 10) / 10;
    const cumulative = Math.round((termTotal + broughtForward) * 10) / 10;
    const roundedTermTotal = Math.round(termTotal * 10) / 10;

    return {
      id: classResult.studentId,
      name: classResult.studentName,
      grades,
      termTotal: roundedTermTotal,
      broughtForward,
      cumulative,
      average,
      position,
      remarks
    };
  }

  /**
   * Check if student has complete assessments for term result calculation
   */
  private async hasCompleteAssessments(studentId: string, termId: string): Promise<boolean> {
    try {
      const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
      
      // Student must have at least some assessments recorded
      if (subjectTotals.length === 0) {
        return false;
      }

      // Check if student has assessments in all expected subjects for their grade level and school
      const student = await this.db.getStudent(studentId);
      if (!student) return false;

      // Get expected subjects for this student's grade level and school
      let expectedSubjects = await this.db.getSubjectsByGradeLevel(student.gradeLevel);
      // Filter by school if student has schoolId
      if (student.schoolId) {
        expectedSubjects = expectedSubjects.filter(subject => subject.schoolId === student.schoolId);
      }
      
      const recordedSubjectIds = subjectTotals.map(st => st.subjectId);
      
      // Prevent division by zero
      if (expectedSubjects.length === 0) {
        console.log(`✕ No expected subjects found for student ${studentId} (grade: ${student.gradeLevel}, school: ${student.schoolId})`);
        return subjectTotals.length >= 3; // Fallback: require at least 3 subjects
      }
      
      // Must have assessments in at least 70% of expected subjects
      const completionRate = recordedSubjectIds.length / expectedSubjects.length;
      
      console.log(`✓ Student ${studentId} completion rate: ${Math.round(completionRate * 100)}% (${recordedSubjectIds.length}/${expectedSubjects.length} subjects)`);
      
      return completionRate >= 0.7; // At least 70% of subjects must have assessments
    } catch (error) {
      console.error(`✕ Error checking assessment completion for student ${studentId}:`, error);
      return false;
    }
  }

  /**
   * Use existing grading endpoint to get class results - with automatic term result calculation for complete assessments
   */
  private async getClassResults(termId: string, gradeLevel: string, schoolId: string): Promise<any> {
    // Get students for the specific school and grade level
    const students = await this.db.getStudentsByGradeLevel(gradeLevel as any, schoolId);
    console.log(`✓ Found ${students.length} students in grade ${gradeLevel} for school ${schoolId}`);

    // Process each student and calculate term results only for those with complete assessments
    const enrichedResults = [];
    for (const student of students) {
      try {
        // Verify student belongs to the correct school (extra safety check)
        if (student.schoolId !== schoolId) {
          console.log(`✓ Skipping student ${student.name} - belongs to different school (${student.schoolId})`);
          continue;
        }

        // Check if student has complete assessments
        const hasComplete = await this.hasCompleteAssessments(student.id, termId);
        
        if (!hasComplete) {
          console.log(`✓ Skipping student ${student.name} - incomplete assessments`);
          continue;
        }

        // Check if term result exists
        let termResult = await this.db.getTermResult(student.id, termId);
        
        // If no term result exists, calculate it using GradingService
        if (!termResult) {
          console.log(`✓ Auto-calculating term result for student ${student.name} (complete assessments)`);
          termResult = await this.gradingService.calculateTermResult(student.id, termId);
        } else {
          console.log(`✓ Using existing term result for student ${student.name}`);
        }

        enrichedResults.push({
          ...termResult,
          studentName: student.name
        });
      } catch (error) {
        console.error(`✓ Error processing student ${student.id}:`, error);
        // Continue with other students
      }
    }

    console.log(`✓ Processed ${enrichedResults.length} students with complete assessments and term results`);

    return {
      data: {
        termId,
        gradeLevel,
        totalStudents: enrichedResults.length,
        results: enrichedResults
      }
    };
  }

  /**
   * Use existing grading endpoint to get student subject totals
   */
  private async getStudentSubjectTotals(studentId: string, termId: string): Promise<any> {
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);

    // Enrich with subject names (same logic as GradingController)
    const enrichedTotals = [];
    for (const total of subjectTotals) {
      const subject = await this.db.getSubject(total.subjectId);
      enrichedTotals.push({
        ...total,
        subjectName: subject?.name || 'Unknown Subject',
        subjectCode: subject?.code || 'N/A'
      });
    }

    return {
      data: {
        studentId,
        termId,
        totalSubjects: enrichedTotals.length,
        subjectTotals: enrichedTotals
      }
    };
  }

  /**
   * Use existing grading endpoint to get student assessments
   */
  private async getStudentAssessments(studentId: string, termId: string): Promise<any> {
    // Get assessments (same logic as GradingController)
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
        assessmentType: assessment.assessmentType,
        week: assessment.week,
        maxPoints: assessment.maxPoints,
        score: assessment.score
      });
    }

    const student = await this.db.getStudent(studentId);
    const term = await this.db.getTerm(termId);

    return {
      data: {
        studentId,
        studentName: student?.name,
        termId,
        termName: term?.name,
        subjects: Object.values(assessmentsBySubject)
      }
    };
  }

  /**
   * Calculate weekly total from assessment data (existing endpoint format)
   */
  private calculateWeeklyFromAssessments(assessments: any[]): number {
    return assessments
      .filter(a => a.assessmentType === 'weekly')
      .reduce((sum, a) => sum + a.score, 0);
  }

  /**
   * Get summative score from assessment data (existing endpoint format)
   */
  private getSummativeFromAssessments(assessments: any[]): number {
    const summative = assessments.find(a => a.assessmentType === 'summative');
    return summative?.score || 0;
  }

  /**
   * Get exam score from assessment data (existing endpoint format)
   */
  private getExamFromAssessments(assessments: any[]): number {
    const exam = assessments.find(a => a.assessmentType === 'exam');
    return exam?.score || 0;
  }

  /**
   * Generate remarks based on class result data and term
   */
  private async getRemarks(classResult?: any, termName?: string): Promise<string> {
    if (!classResult) return '';

    // Determine if this is 3rd term
    const isThirdTerm = termName ? 
      termName.toLowerCase().includes('third') || 
      termName.toLowerCase().includes('3rd') ||
      termName.toLowerCase().includes('term 3') ||
      termName.toLowerCase().includes('term_3') :
      false;

    // Apply term-based remarks logic
    switch (classResult.promotionStatus) {
      case 'PROMOTED':
      case 'promoted':
        return 'PASSED';
      case 'REPEAT':
      case 'retained':
        // In 3rd term: use REPEAT, in 1st/2nd term: use FAILED
        return isThirdTerm ? 'REPEAT' : 'FAILED';
      case 'CONDITIONAL':
      case 'conditional':
        // Conditional promotion typically means passed with conditions
        return 'PASSED';
      default:
        // Default to FAILED for 1st/2nd terms, REPEAT for 3rd term
        return isThirdTerm ? 'REPEAT' : 'FAILED';
    }
  }

  /**
   * Format position number as ordinal (1st, 2nd, 3rd, etc.)
   */
  private formatPosition(position: number): string {
    const suffix = position === 1 ? 'st' : position === 2 ? 'nd' : position === 3 ? 'rd' : 'th';
    return `${position}${suffix}`;
  }

  /**
   * Calculate class positions based on termTotal (highest gets 1st, next gets 2nd, etc.)
   */
  private calculateClassPositions(students: ClassSheetStudent[]): void {
    // Sort students by termTotal in descending order (highest first)
    const sortedStudents = [...students].sort((a, b) => b.termTotal - a.termTotal);
    
    // Assign positions based on ranking
    sortedStudents.forEach((student, index) => {
      const originalStudent = students.find(s => s.id === student.id);
      if (originalStudent) {
        originalStudent.position = this.formatPosition(index + 1); // 1st, 2nd, 3rd, etc.
      }
    });
    
    console.log(`✓ Assigned positions: ${students.map(s => `${s.name}: ${s.position}`).join(', ')}`);
  }

  /**
   * Calculate class-wide statistics
   */
  private calculateClassStatistics(students: ClassSheetStudent[]) {
    const totalStudents = students.length;
    const passedStudents = students.filter(s => s.remarks === 'PASSED').length;
    const failedStudents = students.filter(s => s.remarks === 'FAILED' || s.remarks === 'REPEAT').length;

    const averages = students.map(s => s.average);
    const classAverage = averages.length > 0
      ? Math.round((averages.reduce((sum, avg) => sum + avg, 0) / averages.length) * 10) / 10
      : 0;

    const highestScore = averages.length > 0 ? Math.max(...averages) : 0;
    const lowestScore = averages.length > 0 ? Math.min(...averages) : 0;

    return {
      totalStudents,
      passedStudents,
      failedStudents,
      classAverage,
      highestScore,
      lowestScore
    };
  }

  /**
   * Generate student performance summary
   */
  async generateStudentSummary(studentId: string, termId: string): Promise<any> {
    const student = await this.db.getStudent(studentId);
    if (!student) {
      throw new Error('Student not found');
    }

    const termResult = await this.db.getTermResult(studentId, termId);
    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    const assessments = await this.db.getStudentAssessments(studentId, termId);

    // Enrich subject totals with names
    const enrichedSubjects = [];
    for (const subjectTotal of subjectTotals) {
      const subject = await this.db.getSubject(subjectTotal.subjectId);
      const subjectAssessments = assessments.gradeRecords.filter(gr => gr.subjectId === subjectTotal.subjectId);

      enrichedSubjects.push({
        ...subjectTotal,
        subjectName: subject?.name || 'Unknown Subject',
        weekly: this.calculateWeeklyFromAssessments(subjectAssessments),
        summative: this.getSummativeFromAssessments(subjectAssessments),
        exam: this.getExamFromAssessments(subjectAssessments)
      });
    }

    return {
      student: {
        id: student.id,
        name: student.name,
        gradeLevel: student.gradeLevel
      },
      termResult,
      subjects: enrichedSubjects,
      broughtForward: 0
    };
  }
}