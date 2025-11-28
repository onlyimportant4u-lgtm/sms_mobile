import { Router } from 'express';
import * as feesController from './feesController.js';
import { authenticate, authorize } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', feesController.getFees);
router.get('/history', feesController.getPaymentHistory);
router.post('/pay', feesController.processPayment);
router.get('/pending', authorize('admin'), feesController.getPendingFees);

export default router;

