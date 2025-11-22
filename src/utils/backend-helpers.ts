/**
 * Backend Utilities and Helpers
 * Common utility functions for the backend
 */

/**
 * Generate unique ID
 */
export function generateId(prefix: string = ''): string {
  return `${prefix}${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Format time string (e.g., "09:00-10:00")
 */
export function formatTimeSlot(startTime: string, endTime: string): string {
  return `${startTime}-${endTime}`;
}

/**
 * Parse time slot string
 */
export function parseTimeSlot(slot: string): { start: string; end: string } {
  const [start, end] = slot.split('-');
  return { start: start.trim(), end: end.trim() };
}

/**
 * Check if two time slots overlap
 */
export function timeSlotOverlap(
  slot1: { start: string; end: string },
  slot2: { start: string; end: string }
): boolean {
  const parse = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const slot1Start = parse(slot1.start);
  const slot1End = parse(slot1.end);
  const slot2Start = parse(slot2.start);
  const slot2End = parse(slot2.end);

  return slot1Start < slot2End && slot2Start < slot1End;
}

/**
 * Get next time slot
 */
export function getNextTimeSlot(
  timeSlot: string,
  slots: string[]
): string | null {
  const index = slots.indexOf(timeSlot);
  return index !== -1 && index < slots.length - 1 ? slots[index + 1] : null;
}

/**
 * Get previous time slot
 */
export function getPreviousTimeSlot(
  timeSlot: string,
  slots: string[]
): string | null {
  const index = slots.indexOf(timeSlot);
  return index > 0 ? slots[index - 1] : null;
}

/**
 * Get day index (Monday=0, Sunday=6)
 */
export function getDayIndex(day: string): number {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days.indexOf(day);
}

/**
 * Get all days of week
 */
export function getDaysOfWeek(): string[] {
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
}

/**
 * Calculate duration between two times in minutes
 */
export function calculateDuration(startTime: string, endTime: string): number {
  const parse = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  return parse(endTime) - parse(startTime);
}

/**
 * Validate email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate time format (HH:MM)
 */
export function isValidTimeFormat(time: string): boolean {
  const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
}

/**
 * Validate time slot format (HH:MM-HH:MM)
 */
export function isValidTimeSlotFormat(slot: string): boolean {
  const parts = slot.split('-');
  if (parts.length !== 2) return false;
  return isValidTimeFormat(parts[0].trim()) && isValidTimeFormat(parts[1].trim());
}

/**
 * Batch array into chunks
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Merge objects recursively
 */
export function mergeObjects<T>(obj1: T, obj2: Partial<T>): T {
  return {
    ...obj1,
    ...obj2,
  };
}

/**
 * Get unique values from array
 */
export function getUnique<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

/**
 * Sort by property
 */
export function sortByProperty<T>(
  array: T[],
  property: keyof T,
  order: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[property];
    const bVal = b[property];

    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
}

/**
 * Group array by property
 */
export function groupByProperty<T>(
  array: T[],
  property: keyof T
): Map<any, T[]> {
  const map = new Map<any, T[]>();

  for (const item of array) {
    const key = item[property];
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(item);
  }

  return map;
}

/**
 * Get statistics for numeric array
 */
export function getStats(numbers: number[]) {
  if (numbers.length === 0) {
    return { min: 0, max: 0, avg: 0, sum: 0 };
  }

  return {
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    avg: numbers.reduce((a, b) => a + b, 0) / numbers.length,
    sum: numbers.reduce((a, b) => a + b, 0),
  };
}

/**
 * Format bytes to human readable
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format duration to human readable
 */
export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms.toFixed(0)}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  return `${(ms / 60000).toFixed(2)}m`;
}
