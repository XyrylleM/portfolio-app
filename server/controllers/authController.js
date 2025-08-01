import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import config from '../config/config.js';

const authController = {
  signin: async (req, res) => {
    try {
      const { email, password } = req.body;
      // Find user
      const user = await User.findOne({ email });
      if (!user) return res.status(404).json({ message: 'User not found' });

      // Validate password
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) return res.status(401).json({ message: 'Invalid password' });

      // Create token
      const token = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        config.jwtSecret,
        { expiresIn: '1h' }
      );

      // Set cookie
      res.cookie('token', token, { 
        httpOnly: true,
        maxAge: 3600000, // 1 hour
        secure: process.env.NODE_ENV === 'production'
      });

      res.json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  signout: (req, res) => {
    res.clearCookie('token');
    res.json({ message: 'Signed out successfully' });
  }
};

export default authController;