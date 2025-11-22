import { Router } from 'express';
import { ResourceController } from '../controllers/ResourceController';

const router = Router();

// Faculty routes
router.post('/faculty', ResourceController.createFaculty);
router.get('/faculty', ResourceController.getAllFaculty);
router.get('/faculty/:id', ResourceController.getFacultyById);
router.put('/faculty/:id', ResourceController.updateFaculty);
router.delete('/faculty/:id', ResourceController.deleteFaculty);

// Subject routes
router.post('/subject', ResourceController.createSubject);
router.get('/subject', ResourceController.getAllSubjects);
router.get('/subject/:id', ResourceController.getSubjectById);
router.put('/subject/:id', ResourceController.updateSubject);
router.delete('/subject/:id', ResourceController.deleteSubject);

// Classroom routes
router.post('/classroom', ResourceController.createClassroom);
router.get('/classroom', ResourceController.getAllClassrooms);
router.get('/classroom/:id', ResourceController.getClassroomById);
router.put('/classroom/:id', ResourceController.updateClassroom);
router.delete('/classroom/:id', ResourceController.deleteClassroom);

// Section routes
router.post('/section', ResourceController.createSection);
router.get('/section', ResourceController.getAllSections);
router.get('/section/:id', ResourceController.getSectionById);
router.put('/section/:id', ResourceController.updateSection);
router.delete('/section/:id', ResourceController.deleteSection);

export default router;
