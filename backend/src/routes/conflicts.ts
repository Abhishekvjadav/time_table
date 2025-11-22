import { Router } from 'express';
import { ConflictController } from '../controllers/ConflictController';

const router = Router();

router.get('/', ConflictController.getAllConflicts);
router.get('/timetable/:timetableId', ConflictController.getConflictsByTimetable);
router.get('/:id', ConflictController.getConflictById);
router.patch('/:id/resolve', ConflictController.resolveConflict);
router.delete('/:id', ConflictController.deleteConflict);

export default router;
