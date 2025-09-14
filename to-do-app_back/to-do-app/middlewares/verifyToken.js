const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ status: 'fail', message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({ status: 'fail', message: 'Invalid token or user not found' });
    }

    req.user = user;
    next();

  } catch (err) {
    res.status(401).json({ status: 'fail', message: 'Token verification failed', error: err.message });
  }
};

module.exports = verifyToken;
