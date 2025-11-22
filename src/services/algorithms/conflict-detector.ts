/**
 * Conflict Detection Service
 * Identifies scheduling conflicts in timetables
 * 
 * Types of conflicts detected:
 * - Faculty conflicts (same faculty in multiple classes at same time)
 * - Classroom conflicts (same classroom double-booked)
 * - Section conflicts (same section in multiple classes at same time)
 */

interface ScheduleEntry {
  id: string;
  faculty: string;
  subject: string;
  classroom: string;
  section: string;
  day: string;
  timeSlot: string;
}

export interface Conflict {
  id: string;
  type: 'faculty' | 'classroom' | 'section';
  severity: 'low' | 'medium' | 'high';
  description: string;
  affectedEntries: string[];
  suggestedResolution?: string;
}

export class ConflictDetectorService {
  /**
   * Detect all conflicts in a schedule
   */
  static detectAllConflicts(schedule: ScheduleEntry[]): Conflict[] {
    const conflicts: Conflict[] = [];

    conflicts.push(...this.detectFacultyConflicts(schedule));
    conflicts.push(...this.detectClassroomConflicts(schedule));
    conflicts.push(...this.detectSectionConflicts(schedule));

    return conflicts;
  }

  /**
   * Detect faculty scheduling conflicts
   * A faculty cannot teach two classes at the same time
   */
  private static detectFacultyConflicts(schedule: ScheduleEntry[]): Conflict[] {
    const conflicts: Conflict[] = [];
    const facultySchedule = new Map<
      string,
      Map<string, Map<string, ScheduleEntry[]>>
    >();

    // Group entries by faculty, day, and time slot
    for (const entry of schedule) {
      if (!facultySchedule.has(entry.faculty)) {
        facultySchedule.set(entry.faculty, new Map());
      }

      const dayMap = facultySchedule.get(entry.faculty)!;
      if (!dayMap.has(entry.day)) {
        dayMap.set(entry.day, new Map());
      }

      const timeMap = dayMap.get(entry.day)!;
      if (!timeMap.has(entry.timeSlot)) {
        timeMap.set(entry.timeSlot, []);
      }

      timeMap.get(entry.timeSlot)!.push(entry);
    }

    // Check for conflicts
    for (const [faculty, dayMap] of facultySchedule) {
      for (const [day, timeMap] of dayMap) {
        for (const [timeSlot, entries] of timeMap) {
          if (entries.length > 1) {
            const conflict: Conflict = {
              id: `conflict-${Date.now()}-${Math.random()}`,
              type: 'faculty',
              severity: 'high',
              description: `Faculty ${faculty} is scheduled for ${entries.length} classes on ${day} at ${timeSlot}`,
              affectedEntries: entries.map((e) => e.id),
              suggestedResolution: `Reschedule one or more classes to different time slots`,
            };
            conflicts.push(conflict);
          }
        }
      }
    }

    return conflicts;
  }

  /**
   * Detect classroom scheduling conflicts
   * A classroom cannot host two classes at the same time
   */
  private static detectClassroomConflicts(
    schedule: ScheduleEntry[]
  ): Conflict[] {
    const conflicts: Conflict[] = [];
    const classroomSchedule = new Map<
      string,
      Map<string, Map<string, ScheduleEntry[]>>
    >();

    // Group entries by classroom, day, and time slot
    for (const entry of schedule) {
      if (!classroomSchedule.has(entry.classroom)) {
        classroomSchedule.set(entry.classroom, new Map());
      }

      const dayMap = classroomSchedule.get(entry.classroom)!;
      if (!dayMap.has(entry.day)) {
        dayMap.set(entry.day, new Map());
      }

      const timeMap = dayMap.get(entry.day)!;
      if (!timeMap.has(entry.timeSlot)) {
        timeMap.set(entry.timeSlot, []);
      }

      timeMap.get(entry.timeSlot)!.push(entry);
    }

    // Check for conflicts
    for (const [classroom, dayMap] of classroomSchedule) {
      for (const [day, timeMap] of dayMap) {
        for (const [timeSlot, entries] of timeMap) {
          if (entries.length > 1) {
            const conflict: Conflict = {
              id: `conflict-${Date.now()}-${Math.random()}`,
              type: 'classroom',
              severity: 'high',
              description: `Classroom ${classroom} is double-booked on ${day} at ${timeSlot}`,
              affectedEntries: entries.map((e) => e.id),
              suggestedResolution: `Allocate an alternative classroom for one of the classes`,
            };
            conflicts.push(conflict);
          }
        }
      }
    }

    return conflicts;
  }

  /**
   * Detect section scheduling conflicts
   * A section cannot attend two classes at the same time
   */
  private static detectSectionConflicts(schedule: ScheduleEntry[]): Conflict[] {
    const conflicts: Conflict[] = [];
    const sectionSchedule = new Map<
      string,
      Map<string, Map<string, ScheduleEntry[]>>
    >();

    // Group entries by section, day, and time slot
    for (const entry of schedule) {
      if (!sectionSchedule.has(entry.section)) {
        sectionSchedule.set(entry.section, new Map());
      }

      const dayMap = sectionSchedule.get(entry.section)!;
      if (!dayMap.has(entry.day)) {
        dayMap.set(entry.day, new Map());
      }

      const timeMap = dayMap.get(entry.day)!;
      if (!timeMap.has(entry.timeSlot)) {
        timeMap.set(entry.timeSlot, []);
      }

      timeMap.get(entry.timeSlot)!.push(entry);
    }

    // Check for conflicts
    for (const [section, dayMap] of sectionSchedule) {
      for (const [day, timeMap] of dayMap) {
        for (const [timeSlot, entries] of timeMap) {
          if (entries.length > 1) {
            const conflict: Conflict = {
              id: `conflict-${Date.now()}-${Math.random()}`,
              type: 'section',
              severity: 'high',
              description: `Section ${section} has ${entries.length} overlapping classes on ${day} at ${timeSlot}`,
              affectedEntries: entries.map((e) => e.id),
              suggestedResolution: `Adjust class timings to avoid overlap`,
            };
            conflicts.push(conflict);
          }
        }
      }
    }

    return conflicts;
  }

  /**
   * Calculate conflict severity based on impact
   */
  static calculateSeverity(conflict: Conflict): 'low' | 'medium' | 'high' {
    if (conflict.affectedEntries.length >= 3) return 'high';
    if (conflict.affectedEntries.length === 2) return 'medium';
    return 'low';
  }

  /**
   * Get conflict statistics
   */
  static getConflictStatistics(conflicts: Conflict[]) {
    return {
      total: conflicts.length,
      byType: {
        faculty: conflicts.filter((c) => c.type === 'faculty').length,
        classroom: conflicts.filter((c) => c.type === 'classroom').length,
        section: conflicts.filter((c) => c.type === 'section').length,
      },
      bySeverity: {
        low: conflicts.filter((c) => c.severity === 'low').length,
        medium: conflicts.filter((c) => c.severity === 'medium').length,
        high: conflicts.filter((c) => c.severity === 'high').length,
      },
    };
  }
}
