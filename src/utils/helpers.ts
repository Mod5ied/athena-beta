// Helper utility functions for athena-beta

/**
 * Generate a unique ID (simple UUID v4 implementation)
 */
export function generateId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Round number to specified decimal places
 */
export function roundToDecimals(num: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

/**
 * Format date to Nigerian academic format
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString().split('T')[0];
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sanitize string input
 */
export function sanitizeString(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}

/**
 * Calculate age from date of birth
 */
export function calculateAge(dateOfBirth: string): number {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * Parse grade level to numeric value for sorting
 */
export function parseGradeLevel(gradeLevel: string): number {
  const matches = gradeLevel.match(/(\d+)/);
  return matches ? parseInt(matches[1]) : 0;
}

/**
 * Format percentage to string with symbol
 */
export function formatPercentage(percentage: number): string {
  return `${roundToDecimals(percentage, 1)}%`;
}

/**
 * Get current Nigerian academic session
 */
export function getCurrentAcademicSession(): string {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  
  // Nigerian academic year typically runs September to July
  if (currentMonth >= 9) {
    return `${currentYear}/${currentYear + 1}`;
  } else {
    return `${currentYear - 1}/${currentYear}`;
  }
}

/**
 * Validate Nigerian grading score
 */
export function isValidScore(score: number, maxPoints: number): boolean {
  return score >= 0 && score <= maxPoints && !isNaN(score);
}

/**
 * Generate term name
 */
export function generateTermName(termNumber: number, year?: number): string {
  const currentYear = year || new Date().getFullYear();
  const termNames = ['First Term', 'Second Term', 'Third Term'];
  const termName = termNames[termNumber - 1] || 'Unknown Term';
  return `${termName} ${getCurrentAcademicSession()}`;
}