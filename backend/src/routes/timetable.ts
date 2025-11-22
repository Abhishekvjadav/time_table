import { Router } from 'express';
import { TimetableController } from '../controllers/TimetableController';

const router = Router();

router.post('/', TimetableController.createTimetable);
router.get('/', TimetableController.getAllTimetables);
router.get('/:id', TimetableController.getTimetableById);
router.put('/:id', TimetableController.updateTimetable);
router.delete('/:id', TimetableController.deleteTimetable);
router.patch('/:id/publish', TimetableController.publishTimetable);
router.post('/:id/entries', TimetableController.addScheduleEntry);
router.delete('/:id/entries/:entryId', TimetableController.removeScheduleEntry);
router.post('/:id/detect-conflicts', TimetableController.detectConflicts);

export default router;
