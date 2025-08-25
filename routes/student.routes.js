import express from 'express';
import { register as registerStudent } from '../controllers/auth.controller.js';

const router = express.Router();

// Corresponds to the student registration form in home.html
router.post('/register', registerStudent);

export default router;