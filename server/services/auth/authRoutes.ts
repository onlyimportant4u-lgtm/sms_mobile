import { Router } from 'express';
import passport from 'passport';
import * as authController from './authController.js';
import { googleAuth, googleCallback } from './googleAuth.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/otp/send', authController.sendOTP);
router.post('/otp/verify', authController.verifyOTPLogin);
router.get('/google', googleAuth);
router.get('/google/callback', passport.authenticate('google', { session: false }), googleCallback);
router.get('/me', authenticate, authController.getMe);

export default router;

