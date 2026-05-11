import express from 'express';
import { registerUser } from '../controllers/authController.js';

const router = express.Router();    //express.Router() creates a mini express application for routes.

router.post('/register', registerUser);

router.post('/login', (req, res) => {
    res.send('Login Route');
});

export default router;