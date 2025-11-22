import { Conflict } from '../models/Conflict';
import { Timetable } from '../models/Timetable';

export class ConflictService {
  static async createConflict(data: any) {
    return await Conflict.create(data);
  }

  static async getConflictsByTimetable(timetableId: string) {
    return await Conflict.find({ timetable: timetableId })
      .populate('timetable')
      .sort({ severity: -1, createdAt: -1 });
  }

  static async getAllConflicts() {
    return await Conflict.find()
      .populate('timetable')
      .sort({ resolved: 1, severity: -1, createdAt: -1 });
  }

  static async getConflictById(id: string) {
    return await Conflict.findById(id).populate('timetable');
  }

  static async resolveConflict(id: string, resolution: string) {
    return await Conflict.findByIdAndUpdate(
      id,
      { resolved: true, resolution },
      { new: true }
    ).populate('timetable');
  }

  static async deleteConflict(id: string) {
    return await Conflict.findByIdAndDelete(id);
  }

  static async detectConflicts(timetableId: string) {
    const timetable = await Timetable.findById(timetableId).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);

    if (!timetable) {
      throw new Error('Timetable not found');
    }

    const conflicts: any[] = [];
    const entries = timetable.scheduleEntries as any[];

    // Check for faculty conflicts
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const entry1 = entries[i];
        const entry2 = entries[j];

        // Same faculty, overlapping time
        if (
          entry1.faculty.toString() === entry2.faculty.toString() &&
          this.timesOverlap(entry1.startTime, entry1.endTime, entry2.startTime, entry2.endTime) &&
          entry1.day === entry2.day
        ) {
          conflicts.push({
            timetable: timetableId,
            type: 'faculty',
            severity: 'high',
            description: `Faculty ${entry1.faculty.name} has conflicting classes on ${entry1.day}`,
            affectedEntities: [entry1.faculty._id.toString(), entry2.faculty._id.toString()],
          });
        }

        // Same classroom, overlapping time
        if (
          entry1.classroom.toString() === entry2.classroom.toString() &&
          this.timesOverlap(entry1.startTime, entry1.endTime, entry2.startTime, entry2.endTime) &&
          entry1.day === entry2.day
        ) {
          conflicts.push({
            timetable: timetableId,
            type: 'classroom',
            severity: 'high',
            description: `Classroom ${entry1.classroom.roomNumber} is double-booked on ${entry1.day}`,
            affectedEntities: [entry1.classroom._id.toString(), entry2.classroom._id.toString()],
          });
        }

        // Same section, overlapping time
        if (
          entry1.section.toString() === entry2.section.toString() &&
          this.timesOverlap(entry1.startTime, entry1.endTime, entry2.startTime, entry2.endTime) &&
          entry1.day === entry2.day
        ) {
          conflicts.push({
            timetable: timetableId,
            type: 'section',
            severity: 'high',
            description: `Section ${entry1.section.sectionCode} has conflicting classes on ${entry1.day}`,
            affectedEntities: [entry1.section._id.toString(), entry2.section._id.toString()],
          });
        }
      }
    }

    // Save detected conflicts
    if (conflicts.length > 0) {
      await Conflict.insertMany(conflicts);
    }

    return conflicts;
  }

  private static timesOverlap(start1: string, end1: string, start2: string, end2: string): boolean {
    const s1 = parseInt(start1.replace(':', ''));
    const e1 = parseInt(end1.replace(':', ''));
    const s2 = parseInt(start2.replace(':', ''));
    const e2 = parseInt(end2.replace(':', ''));

    return s1 < e2 && s2 < e1;
  }
}
