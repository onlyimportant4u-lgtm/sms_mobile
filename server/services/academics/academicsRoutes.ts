import { Router } from 'express';
import * as academicsController from './academicsController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/timetable/:classId', academicsController.getTimetable);
router.post('/timetable/:classId', authorize('teacher', 'admin'), academicsController.updateTimetable);
router.get('/lesson-plans/:classId', academicsController.getLessonPlans);
router.post('/lesson-plans', authorize('teacher', 'admin'), academicsController.createLessonPlan);
router.get('/assignments', academicsController.getAssignments);
router.post('/assignments', authorize('teacher', 'admin'), academicsController.createAssignment);
router.post('/assignments/:assignmentId/submit', academicsController.submitAssignment);

export default router;

