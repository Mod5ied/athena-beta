// ID generation utilities for Athena-Beta

/**
 * Generate a UUID v4 string
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Generate a short unique ID (8 characters)
 */
export function generateShortId(): string {
  return Math.random().toString(36).substr(2, 8);
}

/**
 * Generate a prefixed ID with timestamp
 */
export function generatePrefixedId(prefix: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Generate a student ID with grade level prefix
 */
export function generateStudentId(gradeLevel: string): string {
  return generatePrefixedId(`student_${gradeLevel.toLowerCase()}`);
}

/**
 * Generate a term ID with year and term number
 */
export function generateTermId(year: number, termNumber: number): string {
  return `term_${year}_${termNumber}_${generateShortId()}`;
}