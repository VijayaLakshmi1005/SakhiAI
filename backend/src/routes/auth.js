const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('language').optional().isIn(['en', 'hi', 'kn', 'ta', 'te'])
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array(), message: errors.array()[0].msg });
    }

    const { name, email, password, language = 'en', phone, dueDate } = req.body;

    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const user = await User.create({ name, email, password, language, phone, dueDate });
    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'Account created successfully. Welcome to Sakhi Care AI!',
      token,
      user: user.toSafeObject()
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/auth/login
// @desc    Login user
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    // Check for demo admin login
    if (email === 'admin@sakhicare.ai' && password === 'Admin@123') {
      const demoToken = jwt.sign(
        { id: 'demo-admin-id', role: 'admin', name: 'Admin User', email },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        success: true,
        message: 'Welcome back, Admin!',
        token: demoToken,
        user: { _id: 'demo-admin-id', name: 'Admin User', email, role: 'admin', language: 'en' }
      });
    }

    // Check for demo user login
    if (email === 'vijaya@example.com' && password === 'User@123') {
      const demoToken = jwt.sign(
        { id: 'demo-user-id', role: 'user', name: 'Vijaya Lakshmi', email },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        success: true,
        message: 'Welcome back, Vijaya!',
        token: demoToken,
        user: { _id: 'demo-user-id', name: 'Vijaya Lakshmi', email, role: 'user', language: 'kn', pregnancyWeek: 24 }
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.isActive) {
      return res.status(401).json({ success: false, message: 'Your account has been deactivated. Please contact support.' });
    }

    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id, user.role);
    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: user.toSafeObject()
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/auth/me
// @desc    Get current logged-in user
router.get('/me', auth, async (req, res, next) => {
  try {
    // If demo mode
    if (!req.user._id || req.user._id === 'demo-admin-id' || req.user._id === 'demo-user-id') {
      return res.json({ success: true, user: req.user });
    }
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    res.json({ success: true, user: user.toSafeObject() });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
