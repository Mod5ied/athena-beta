// GradingService for Athena-Beta
// Nigerian Grading System - Simplified Single-Teacher Model

import { DatabaseService } from './DatabaseService';
import type { 
  GradeRecord, 
  SubjectTotal, 
  TermResult,
  AssessmentType,
  GradeLetter,
  Student,
  NIGERIAN_GRADING_CONFIG 
} from '../types';
import { generateUUID } from '../utils/id';

export class GradingService {
  private db: DatabaseService;

  constructor(env: any) {
    this.db = new DatabaseService(env);
  }

  async recordAssessment(
    studentId: string,
    subjectId: string,
    termId: string,
    assessmentType: AssessmentType,
    score: number,
    week?: number
  ): Promise<GradeRecord> {
    const gradeRecord: GradeRecord = {
      id: generateUUID(),
      studentId,
      subjectId,
      termId,
      assessmentType,
      score,
      maxPoints: this.getMaxPoints(assessmentType),
      week,
      gradedAt: new Date().toISOString(),
      percentageCached: Math.round((score / this.getMaxPoints(assessmentType)) * 100)
    };

    await this.db.createGradeRecord(gradeRecord);
    await this.calculateSubjectTotal(studentId, subjectId, termId);
    return gradeRecord;
  }

  private getMaxPoints(type: AssessmentType): number {
    return type === 'weekly' ? 5 : 20;
  }

  async calculateSubjectTotal(studentId: string, subjectId: string, termId: string): Promise<SubjectTotal> {
    const records = await this.db.getStudentSubjectGrades(studentId, subjectId, termId);
    
    const weeklyRecords = records.filter(r => r.assessmentType === 'weekly');
    const weeklyAvg = weeklyRecords.length > 0 
      ? weeklyRecords.reduce((sum, r) => sum + r.score, 0) / weeklyRecords.length 
      : 0;
    
    const summative = records.find(r => r.assessmentType === 'summative')?.score || 0;
    const exam = records.find(r => r.assessmentType === 'exam')?.score || 0;
    
    const totalScore = (weeklyAvg * 0.6) + (summative * 0.2) + (exam * 0.2);
    
    const subjectTotal: SubjectTotal = {
      id: `${studentId}_${subjectId}_${termId}`,
      studentId,
      subjectId,
      termId,
      weeklyAverage: Math.round(weeklyAvg * 100) / 100,
      summativeScore: summative,
      examScore: exam,
      totalScore: Math.round(totalScore * 100) / 100,
      percentage: Math.round(totalScore * 100) / 100,
      grade: this.calculateGrade(totalScore),
      passStatus: totalScore >= 40,
      calculatedAt: new Date().toISOString()
    };

    await this.db.createOrUpdateSubjectTotal(subjectTotal);
    return subjectTotal;
  }

  private calculateGrade(percentage: number): GradeLetter {
    if (percentage >= 70) return 'A';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    if (percentage >= 40) return 'D';
    return 'F';
  }

  async calculateTermResult(studentId: string, termId: string): Promise<TermResult> {
    const student = await this.db.getStudent(studentId);
    if (!student) throw new Error('Student not found');

    const subjectTotals = await this.db.getStudentSubjectTotals(studentId, termId);
    if (subjectTotals.length === 0) throw new Error('No assessments found');

    const totalSubjects = subjectTotals.length;
    const subjectsPassed = subjectTotals.filter(st => st.passStatus).length;
    const subjectsFailed = totalSubjects - subjectsPassed;
    const overallAverage = Math.round(
      (subjectTotals.reduce((sum, st) => sum + st.percentage, 0) / totalSubjects) * 100
    ) / 100;

    // Since all subjects are now core, get all subjects for the grade level
    const allSubjects = await this.db.getSubjectsByGradeLevel(student.gradeLevel);
    const coreSubjects = allSubjects; // All subjects are core now
    const coreSubjectIds = coreSubjects.map(s => s.id);
    const coreSubjectTotals = subjectTotals.filter(st => coreSubjectIds.includes(st.subjectId));
    const coreSubjectsPassed = coreSubjectTotals.filter(st => st.passStatus).length;

    const promotionStatus = this.calculatePromotionStatus(subjectsPassed, coreSubjectsPassed, coreSubjects.length, overallAverage);

    const termResult: TermResult = {
      id: `${studentId}_${termId}`,
      studentId,
      termId,
      totalSubjects,
      subjectsPassed,
      subjectsFailed,
      coreSubjectsPassed,
      overallAverage,
      overallGrade: this.calculateGrade(overallAverage),
      promotionStatus,
      calculatedAt: new Date().toISOString()
    };

    await this.db.createOrUpdateTermResult(termResult);
    return termResult;
  }

  private calculatePromotionStatus(subjectsPassed: number, coreSubjectsPassed: number, totalCoreSubjects: number, overallAverage: number): 'promoted' | 'retained' | 'conditional' {
    if (coreSubjectsPassed < totalCoreSubjects || subjectsPassed < 5) {
      return 'retained';
    }
    if (overallAverage < 40) {
      return overallAverage >= 35 ? 'conditional' : 'retained';
    }
    return 'promoted';
  }

  // Additional methods needed by controllers
  async validateAssessmentSchedule(studentId: string, subjectId: string, termId: string, assessmentType: AssessmentType, week?: number): Promise<{ valid: boolean; error?: string }> {
    const student = await this.db.getStudent(studentId);
    if (!student) {
      return { valid: false, error: 'Student not found' };
    }

    const subject = await this.db.getSubject(subjectId);
    if (!subject) {
      return { valid: false, error: 'Subject not found' };
    }

    const term = await this.db.getTerm(termId);
    if (!term) {
      return { valid: false, error: 'Term not found' };
    }

    if (term.status !== 'active') {
      return { valid: false, error: 'Cannot record assessments for inactive term' };
    }

    if (assessmentType === 'weekly') {
      if (!week || week < 2 || week > 11) {
        return { valid: false, error: 'Weekly assessments must be for weeks 2-11' };
      }
      
      if (week > term.currentWeek) {
        return { valid: false, error: `Cannot record assessment for future week ${week}. Current week is ${term.currentWeek}` };
      }
    }
    
    if (assessmentType === 'exam') {
      if (!week) {
        return { valid: false, error: 'Week parameter is required for exam assessments' };
      }
      
      if (week > term.currentWeek) {
        return { valid: false, error: `Cannot record exam for future week ${week}. Current week is ${term.currentWeek}` };
      }
    }
    
    // Check for duplicate assessments
    const existingGrades = await this.db.getStudentSubjectGrades(studentId, subjectId, termId);
    const duplicateCheck = existingGrades.find(grade => {
      if (assessmentType === 'exam') {
        // For exams, check if there's already an exam grade (regardless of week)
        return grade.assessmentType === 'exam';
      } else {
        // For weekly/summative, check exact week match
        return grade.week === week && grade.assessmentType === assessmentType;
      }
    });
    
    if (duplicateCheck) {
      if (assessmentType === 'exam') {
        return { valid: false, error: 'An exam grade already exists for this student and subject in this term' };
      } else {
        return { valid: false, error: `A ${assessmentType} assessment already exists for week ${week} in this subject` };
      }
    }

    return { valid: true };
  }

  async calculateClassRankings(termId: string, gradeLevel: string): Promise<void> {
    const termResults = await this.db.getGradeLevelTermResults(termId, gradeLevel as any);
    const sortedResults = termResults.sort((a, b) => b.overallAverage - a.overallAverage);
    
    for (let i = 0; i < sortedResults.length; i++) {
      const result = sortedResults[i];
      result.classPosition = i + 1;
      await this.db.createOrUpdateTermResult(result);
    }
  }
}