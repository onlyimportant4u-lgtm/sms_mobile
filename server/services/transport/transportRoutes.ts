import { Router } from 'express';
import * as transportController from './transportController.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', transportController.getTransportInfo);
router.post('/location', transportController.updateLocation);
router.get('/live/:transportId', transportController.getLiveLocation);

export default router;

