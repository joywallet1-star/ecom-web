const express = require('express');
const router = express.Router();

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', async (req, res) => {
  // This will be implemented after adding auth middleware
  res.json({ message: 'User profile route' });
});

module.exports = router;