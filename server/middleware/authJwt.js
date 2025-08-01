import jwt from 'jsonwebtoken';
import config from '../config/config.js';

const authJwt = {
  // Verify JWT token
  verifyToken: (req, res, next) => {
    const token = req.cookies.token ||
                  req.headers['x-access-token'] ||
                  req.query.token;

    if (!token) {
      return res.status(403).send("A token is required for authentication");
    }

    try {
      const decoded = jwt.verify(token, config.jwtSecret);
      req.user = decoded;
    } catch (err) {
      return res.status(401).send("Invalid Token");
    }
    return next();
  },

  // Check if user is admin
  isAdmin: (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).send("Admin access required");
  }
};

export default authJwt;