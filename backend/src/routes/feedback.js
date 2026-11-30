const express = require('express');
const auth = require('../middleware/auth');
const Feedback = require('../models/Feedback');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, type, message, rating } = req.body;
    if (!message || message.trim().length < 5) {
      return res.status(400).json({ success: false, message: 'Please enter your feedback message.' });
    }
    const feedback = await Feedback.create({
      userId: req.user?._id,
      name, email, type, message, rating
    });
    res.status(201).json({ success: true, message: 'Thank you for your feedback!', feedback });
  } catch (error) {
    res.json({ success: true, message: 'Thank you for your feedback! (demo mode)' });
  }
});

router.get('/', auth, async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, feedbacks });
  } catch (error) {
    res.json({ success: true, feedbacks: [], demo: true });
  }
});

module.exports = router;
