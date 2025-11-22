import { Request, Response } from 'express';
import { ResourceService } from '../services/ResourceService';

export class ResourceController {
  // Faculty Controllers
  static async createFaculty(req: Request, res: Response) {
    try {
      const faculty = await ResourceService.createFaculty(req.body);
      res.status(201).json({ success: true, data: faculty });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async getAllFaculty(req: Request, res: Response) {
    try {
      const faculties = await ResourceService.getAllFaculty();
      res.status(200).json({ success: true, data: faculties });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getFacultyById(req: Request, res: Response) {
    try {
      const faculty = await ResourceService.getFacultyById(req.params.id);
      if (!faculty) {
        return res.status(404).json({ success: false, message: 'Faculty not found' });
      }
      res.status(200).json({ success: true, data: faculty });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateFaculty(req: Request, res: Response) {
    try {
      const faculty = await ResourceService.updateFaculty(req.params.id, req.body);
      res.status(200).json({ success: true, data: faculty });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteFaculty(req: Request, res: Response) {
    try {
      await ResourceService.deleteFaculty(req.params.id);
      res.status(200).json({ success: true, message: 'Faculty deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Subject Controllers
  static async createSubject(req: Request, res: Response) {
    try {
      const subject = await ResourceService.createSubject(req.body);
      res.status(201).json({ success: true, data: subject });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async getAllSubjects(req: Request, res: Response) {
    try {
      const subjects = await ResourceService.getAllSubjects();
      res.status(200).json({ success: true, data: subjects });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getSubjectById(req: Request, res: Response) {
    try {
      const subject = await ResourceService.getSubjectById(req.params.id);
      if (!subject) {
        return res.status(404).json({ success: false, message: 'Subject not found' });
      }
      res.status(200).json({ success: true, data: subject });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateSubject(req: Request, res: Response) {
    try {
      const subject = await ResourceService.updateSubject(req.params.id, req.body);
      res.status(200).json({ success: true, data: subject });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteSubject(req: Request, res: Response) {
    try {
      await ResourceService.deleteSubject(req.params.id);
      res.status(200).json({ success: true, message: 'Subject deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Classroom Controllers
  static async createClassroom(req: Request, res: Response) {
    try {
      const classroom = await ResourceService.createClassroom(req.body);
      res.status(201).json({ success: true, data: classroom });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async getAllClassrooms(req: Request, res: Response) {
    try {
      const classrooms = await ResourceService.getAllClassrooms();
      res.status(200).json({ success: true, data: classrooms });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getClassroomById(req: Request, res: Response) {
    try {
      const classroom = await ResourceService.getClassroomById(req.params.id);
      if (!classroom) {
        return res.status(404).json({ success: false, message: 'Classroom not found' });
      }
      res.status(200).json({ success: true, data: classroom });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateClassroom(req: Request, res: Response) {
    try {
      const classroom = await ResourceService.updateClassroom(req.params.id, req.body);
      res.status(200).json({ success: true, data: classroom });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteClassroom(req: Request, res: Response) {
    try {
      await ResourceService.deleteClassroom(req.params.id);
      res.status(200).json({ success: true, message: 'Classroom deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Section Controllers
  static async createSection(req: Request, res: Response) {
    try {
      const section = await ResourceService.createSection(req.body);
      res.status(201).json({ success: true, data: section });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async getAllSections(req: Request, res: Response) {
    try {
      const sections = await ResourceService.getAllSections();
      res.status(200).json({ success: true, data: sections });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getSectionById(req: Request, res: Response) {
    try {
      const section = await ResourceService.getSectionById(req.params.id);
      if (!section) {
        return res.status(404).json({ success: false, message: 'Section not found' });
      }
      res.status(200).json({ success: true, data: section });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateSection(req: Request, res: Response) {
    try {
      const section = await ResourceService.updateSection(req.params.id, req.body);
      res.status(200).json({ success: true, data: section });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  static async deleteSection(req: Request, res: Response) {
    try {
      await ResourceService.deleteSection(req.params.id);
      res.status(200).json({ success: true, message: 'Section deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
