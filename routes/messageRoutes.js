const express = require('express');
const router = express.Router();
const { getMessages, sendMessage } = require('../controllers/messageController');
const auth = require('../middleware/authMiddleware');

router.get('/:tripId', auth, getMessages);
router.post('/:tripId', auth, sendMessage);

module.exports = router;
