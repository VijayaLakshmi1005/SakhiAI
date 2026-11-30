const express = require('express');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const Resource = require('../models/Resource');

const router = express.Router();

const DEMO_RESOURCES = [
  {
    _id: 'res-1',
    title: 'Nutrition in Pregnancy',
    summary: 'Complete guide to eating well during all trimesters',
    category: 'Nutrition',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    viewCount: 342,
    tags: ['diet', 'vitamins', 'iron', 'folic acid'],
    body: 'During pregnancy, your nutritional needs change significantly...',
    createdAt: new Date('2024-01-15')
  },
  {
    _id: 'res-2',
    title: 'Antenatal Care & Checkups',
    summary: 'Your complete schedule of prenatal visits and what to expect',
    category: 'Checkups',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    viewCount: 289,
    tags: ['checkup', 'ultrasound', 'blood tests'],
    body: 'Regular antenatal checkups are essential for a healthy pregnancy...',
    createdAt: new Date('2024-01-20')
  },
  {
    _id: 'res-3',
    title: 'ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Warning Signs)',
    summary: 'ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಬೇಕಾದ ಸಂದರ್ಭಗಳು',
    category: 'Safety',
    trimester: 'All',
    language: 'kn',
    status: 'Published',
    viewCount: 198,
    tags: ['emergency', 'warning', 'safety'],
    body: 'ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕಾದ ಚಿಹ್ನೆಗಳು...',
    createdAt: new Date('2024-02-01')
  },
  {
    _id: 'res-4',
    title: 'Safe Exercise & Yoga',
    summary: 'Safe prenatal exercise routines for each trimester',
    category: 'Wellness',
    trimester: 'All',
    language: 'en',
    status: 'Published',
    viewCount: 176,
    tags: ['yoga', 'exercise', 'fitness'],
    body: 'Staying active during pregnancy has many benefits...',
    createdAt: new Date('2024-02-10')
  },
  {
    _id: 'res-5',
    title: 'सरकारी स्वास्थ्य योजनाएं',
    summary: 'गर्भवती महिलाओं के लिए सरकारी सहायता योजनाएं',
    category: 'Safety',
    trimester: 'All',
    language: 'hi',
    status: 'Published',
    viewCount: 231,
    tags: ['government', 'schemes', 'JSY', 'PMMVY'],
    body: 'भारत सरकार की जननी सुरक्षा योजना और प्रधानमंत्री मातृ वंदना योजना...',
    createdAt: new Date('2024-02-15')
  }
];

// @route   GET /api/resources
router.get('/', async (req, res, next) => {
  try {
    const { category, trimester, language, search, page = 1, limit = 10 } = req.query;
    
    const query = { status: 'Published' };
    if (category) query.category = category;
    if (trimester) query.trimester = { $in: [trimester, 'All'] };
    if (language) query.language = language;
    if (search) query.$text = { $search: search };

    const resources = await Resource.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    res.json({ success: true, resources, total: resources.length });
  } catch (error) {
    // Demo fallback
    let resources = DEMO_RESOURCES;
    if (req.query.language) resources = resources.filter(r => r.language === req.query.language);
    if (req.query.category) resources = resources.filter(r => r.category === req.query.category);
    res.json({ success: true, resources, total: resources.length, demo: true });
  }
});

// @route   GET /api/resources/:id
router.get('/:id', async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },
      { new: true }
    );
    if (!resource) {
      const demo = DEMO_RESOURCES.find(r => r._id === req.params.id);
      if (demo) return res.json({ success: true, resource: demo });
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }
    res.json({ success: true, resource });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/resources (admin only)
router.post('/', auth, adminOnly, async (req, res, next) => {
  try {
    const resource = await Resource.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, resource });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/resources/:id (admin only)
router.put('/:id', auth, adminOnly, async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!resource) return res.status(404).json({ success: false, message: 'Resource not found.' });
    res.json({ success: true, resource });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/resources/:id (admin only)
router.delete('/:id', auth, adminOnly, async (req, res, next) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Resource deleted.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
