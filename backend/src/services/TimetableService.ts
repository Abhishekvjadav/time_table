import { Timetable } from '../models/Timetable';
import { Conflict } from '../models/Conflict';

export class TimetableService {
  static async createTimetable(data: any) {
    const timetable = await Timetable.create(data);
    return await timetable.populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }

  static async getAllTimetables() {
    return await Timetable.find()
      .populate([
        { path: 'scheduleEntries.faculty' },
        { path: 'scheduleEntries.subject' },
        { path: 'scheduleEntries.classroom' },
        { path: 'scheduleEntries.section' },
      ])
      .sort({ createdAt: -1 });
  }

  static async getTimetableById(id: string) {
    return await Timetable.findById(id).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }

  static async updateTimetable(id: string, data: any) {
    return await Timetable.findByIdAndUpdate(id, data, { new: true }).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }

  static async deleteTimetable(id: string) {
    // Delete associated conflicts
    await Conflict.deleteMany({ timetable: id });
    return await Timetable.findByIdAndDelete(id);
  }

  static async publishTimetable(id: string) {
    return await Timetable.findByIdAndUpdate(
      id,
      { status: 'published', generatedAt: new Date() },
      { new: true }
    ).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }

  static async addScheduleEntry(timetableId: string, entry: any) {
    return await Timetable.findByIdAndUpdate(
      timetableId,
      { $push: { scheduleEntries: entry } },
      { new: true }
    ).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }

  static async removeScheduleEntry(timetableId: string, entryId: string) {
    return await Timetable.findByIdAndUpdate(
      timetableId,
      { $pull: { scheduleEntries: { _id: entryId } } },
      { new: true }
    ).populate([
      { path: 'scheduleEntries.faculty' },
      { path: 'scheduleEntries.subject' },
      { path: 'scheduleEntries.classroom' },
      { path: 'scheduleEntries.section' },
    ]);
  }
}
