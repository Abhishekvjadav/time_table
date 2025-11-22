import { Request, Response } from 'express';
import { TimetableService } from '../services/TimetableService';
import { ConflictService } from '../services/ConflictService';

export class TimetableController {
  static async createTimetable(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.createTimetable(req.body);
      res.status(201).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async getAllTimetables(req: Request, res: Response) {
    try {
      const timetables = await TimetableService.getAllTimetables();
      res.status(200).json({ success: true, data: timetables });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getTimetableById(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.getTimetableById(req.params.id);
      if (!timetable) {
        return res.status(404).json({ success: false, message: 'Timetable not found' });
      }
      res.status(200).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateTimetable(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.updateTimetable(req.params.id, req.body);
      res.status(200).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteTimetable(req: Request, res: Response) {
    try {
      await TimetableService.deleteTimetable(req.params.id);
      res.status(200).json({ success: true, message: 'Timetable deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async publishTimetable(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.publishTimetable(req.params.id);
      res.status(200).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async addScheduleEntry(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.addScheduleEntry(req.params.id, req.body);
      res.status(200).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async removeScheduleEntry(req: Request, res: Response) {
    try {
      const timetable = await TimetableService.removeScheduleEntry(
        req.params.id,
        req.params.entryId
      );
      res.status(200).json({ success: true, data: timetable });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async detectConflicts(req: Request, res: Response) {
    try {
      const conflicts = await ConflictService.detectConflicts(req.params.id);
      res.status(200).json({ success: true, data: conflicts });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
