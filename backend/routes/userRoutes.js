import express from 'express';
import {registerUser, loginUser, getMe} from '../controllers/userController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

//Public authentication routes
router.post('/register',registerUser);
router.post('/login',loginUser);

//Protected route to verify token and fetch current user details
router.get('/me', protect, getMe);

export default router;