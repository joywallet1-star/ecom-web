const express = require('express');
const router = express.Router();

// @desc    Upload image
// @route   POST /api/upload
// @access  Private/Admin
router.post('/', async (req, res) => {
  try {
    // This will be implemented later with Cloudinary
    res.json({ message: 'Image upload route - to be implemented' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;