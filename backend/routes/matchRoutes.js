const express = require('express');
const router = express.Router();
const { exploreMatches, swipe } = require('../controllers/matchController');
const { protect } = require('../middleware/authMiddleware');

router.get('/explore', protect, exploreMatches);
router.post('/swipe', protect, swipe);

module.exports = router;
