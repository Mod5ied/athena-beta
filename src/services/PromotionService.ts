import { DatabaseService } from './DatabaseService';
import { GradingService } from './GradingService';
import type { PromotionResult, GradeLevel } from '../types';

export class PromotionService {
  private db: DatabaseService;
  private gradingService: GradingService;

  constructor(env: any) {
    this.db = new DatabaseService(env);
    this.gradingService = new GradingService(env);
  }

  async calculatePromotion(studentId: string, termId: string): Promise<PromotionResult> {
    const student = await this.db.getStudent(studentId);
    if (!student) throw new Error('Student not found');

    let termResult = await this.db.getTermResult(studentId, termId);
    if (!termResult) {
      termResult = await this.gradingService.calculateTermResult(studentId, termId);
    }

    const [subjectTotals, coreSubjects] = await Promise.all([
      this.db.getStudentSubjectTotals(studentId, termId),
      this.db.getSubjectsByGradeLevel(student.gradeLevel) // All subjects are core now
    ]);

    const coreSubjectsStatus = coreSubjects.map(subject => {
      const subjectTotal = subjectTotals.find(st => st.subjectId === subject.id);
      return {
        subjectName: subject.name,
        passed: subjectTotal ? subjectTotal.passStatus : false,
        score: subjectTotal ? subjectTotal.percentage : 0,
        required: true
      };
    });

    const meetsMinimumSubjects = termResult.subjectsPassed >= 5;
    const meetsAverageRequirement = termResult.overallAverage >= 40;
    const meetsCoreCriteria = termResult.coreSubjectsPassed === coreSubjects.length;

    const promotionResult: PromotionResult = {
      studentId,
      termId,
      currentGradeLevel: student.gradeLevel,
      nextGradeLevel: this.getNextGradeLevel(student.gradeLevel),
      promotionStatus: termResult.promotionStatus,
      termAverage: termResult.overallAverage,
      totalSubjects: termResult.totalSubjects,
      passedSubjects: termResult.subjectsPassed,
      failedSubjects: termResult.subjectsFailed,
      coreSubjectsStatus,
      recommendations: ['Basic recommendations'],
      meetsMinimumSubjects,
      meetsAverageRequirement,
      meetsCoreCriteria,
      calculatedAt: new Date().toISOString()
    };

    await this.db.createPromotionResult(promotionResult);
    return promotionResult;
  }

  async getPromotionStatistics(termId: string, gradeLevel: GradeLevel): Promise<any> {
    const students = await this.db.getStudentsByGradeLevel(gradeLevel);
    const promotionResults = await Promise.all(
      students.map(student => this.calculatePromotion(student.id, termId).catch(() => null))
    );
    
    const validResults = promotionResults.filter(r => r !== null);
    
    return {
      totalStudents: students.length,
      promotedCount: validResults.filter(r => r!.promotionStatus === 'promoted').length,
      retainedCount: validResults.filter(r => r!.promotionStatus === 'retained').length,
      conditionalCount: validResults.filter(r => r!.promotionStatus === 'conditional').length,
      averageScore: validResults.reduce((sum, r) => sum + r!.termAverage, 0) / validResults.length
    };
  }

  async getPromotionPreview(studentId: string, termId: string): Promise<PromotionResult> {
    return this.calculatePromotion(studentId, termId);
  }

  private getNextGradeLevel(currentGrade: GradeLevel): GradeLevel | null {
    const progression: Record<GradeLevel, GradeLevel | 'JSS_1'> = {
      'Basic_1': 'Basic_2',
      'Basic_2': 'Basic_3',
      'Basic_3': 'Basic_4', 
      'Basic_4': 'Basic_5',
      'Basic_5': 'Basic_6',
      'Basic_6': 'JSS_1'
    };
    
    const next = progression[currentGrade];
    return next === 'JSS_1' ? null : next as GradeLevel;
  }
}