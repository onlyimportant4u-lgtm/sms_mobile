import { Router } from 'express';
import * as attendanceController from './attendanceController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/mark', authorize('teacher', 'admin'), attendanceController.markAttendance);
router.get('/', attendanceController.getAttendance);
router.get('/reports', attendanceController.getAttendanceReports);

export default router;

