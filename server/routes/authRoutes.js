import express from 'express';
import authController from '../controllers/authController.js';
import authJwt from '../middleware/authJwt.js';

const router = express.Router();

// Sign in
router.post('/signin', authController.signin);

// Sign out
router.get('/signout', authController.signout);

// This route checks if the user is authenticated
router.get('/check', authJwt.verifyToken, (req, res) => {
  res.json({ 
    user: req.user 
  });
});

export default router;