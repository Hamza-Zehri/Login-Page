import express from 'express';
import { register, login } from '../controllers/auth.controller.js';

const router = express.Router();

// Route for user registration (currently for students)
router.post('/register', register);

// Route for user login (student, instructor, or admin)
router.post('/login', login);

export default router;