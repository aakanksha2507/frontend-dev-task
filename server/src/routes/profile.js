const express = require('express');
const protect = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, (req, res) => {
  res.json(req.user);
});

router.put('/', protect, async (req, res) => {
  try {
    const user = req.user;
    const { name } = req.body;
    if (name) user.name = name;
    await user.save();
    res.json(user);
  } catch (err) {
    console.error('Profile update error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
