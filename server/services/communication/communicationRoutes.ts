import { Router } from 'express';
import * as communicationController from './communicationController.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/messages', communicationController.sendMessage);
router.get('/messages', communicationController.getMessages);
router.get('/contacts', communicationController.getContacts);
router.post('/groups', communicationController.createGroupChat);

export default router;

