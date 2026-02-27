const express = require('express');
const router = express.Router();
const { generateImage, getImages } = require('../controllers/imageController');
const { protect } = require('../middleware/authMiddleware');

router.post('/generate', protect, generateImage);
router.get('/my-images', protect, getImages);

module.exports = router;
