import { Router } from 'express';
import * as examsController from './examsController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', examsController.getExams);
router.post('/', authorize('teacher', 'admin'), examsController.createExam);
router.post('/:examId/marks', authorize('teacher', 'admin'), examsController.enterMarks);
router.get('/:examId/results', examsController.getExamResults);
router.get('/:examId/analytics', examsController.getPerformanceAnalytics);

export default router;

