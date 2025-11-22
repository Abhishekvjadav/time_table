import { Request, Response } from 'express';
import { ConflictService } from '../services/ConflictService';

export class ConflictController {
  static async getAllConflicts(req: Request, res: Response) {
    try {
      const conflicts = await ConflictService.getAllConflicts();
      res.status(200).json({ success: true, data: conflicts });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getConflictsByTimetable(req: Request, res: Response) {
    try {
      const conflicts = await ConflictService.getConflictsByTimetable(req.params.timetableId);
      res.status(200).json({ success: true, data: conflicts });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getConflictById(req: Request, res: Response) {
    try {
      const conflict = await ConflictService.getConflictById(req.params.id);
      if (!conflict) {
        return res.status(404).json({ success: false, message: 'Conflict not found' });
      }
      res.status(200).json({ success: true, data: conflict });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async resolveConflict(req: Request, res: Response) {
    try {
      const { resolution } = req.body;
      const conflict = await ConflictService.resolveConflict(req.params.id, resolution);
      res.status(200).json({ success: true, data: conflict });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteConflict(req: Request, res: Response) {
    try {
      await ConflictService.deleteConflict(req.params.id);
      res.status(200).json({ success: true, message: 'Conflict deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
