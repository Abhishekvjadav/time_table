import { Faculty } from '../models/Faculty';
import { Subject } from '../models/Subject';
import { Classroom } from '../models/Classroom';
import { Section } from '../models/Section';

export class ResourceService {
  // Faculty CRUD Operations
  static async createFaculty(data: any) {
    return await Faculty.create(data);
  }

  static async getAllFaculty() {
    return await Faculty.find();
  }

  static async getFacultyById(id: string) {
    return await Faculty.findById(id);
  }

  static async updateFaculty(id: string, data: any) {
    return await Faculty.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteFaculty(id: string) {
    return await Faculty.findByIdAndDelete(id);
  }

  // Subject CRUD Operations
  static async createSubject(data: any) {
    return await Subject.create(data);
  }

  static async getAllSubjects() {
    return await Subject.find();
  }

  static async getSubjectById(id: string) {
    return await Subject.findById(id);
  }

  static async updateSubject(id: string, data: any) {
    return await Subject.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteSubject(id: string) {
    return await Subject.findByIdAndDelete(id);
  }

  // Classroom CRUD Operations
  static async createClassroom(data: any) {
    return await Classroom.create(data);
  }

  static async getAllClassrooms() {
    return await Classroom.find();
  }

  static async getClassroomById(id: string) {
    return await Classroom.findById(id);
  }

  static async updateClassroom(id: string, data: any) {
    return await Classroom.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteClassroom(id: string) {
    return await Classroom.findByIdAndDelete(id);
  }

  // Section CRUD Operations
  static async createSection(data: any) {
    return await Section.create(data);
  }

  static async getAllSections() {
    return await Section.find();
  }

  static async getSectionById(id: string) {
    return await Section.findById(id);
  }

  static async updateSection(id: string, data: any) {
    return await Section.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteSection(id: string) {
    return await Section.findByIdAndDelete(id);
  }
}
