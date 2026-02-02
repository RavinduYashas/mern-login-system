import express from 'express';
import { signup, signin, google, signout } from '../controllers/authntiController.js';

const router = express.Router();

router.post('/signup',signup);
router.post('/signin', signin); // Assuming you have a signin function in your controller
router.post('/google', google); // Assuming you have a signin function in your controller for Google OAuth
router.get('/signout', signout)

export default router;