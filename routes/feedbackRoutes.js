const express = require('express');
const router = express.Router();
const {
    createFeedback,
    getAllFeedbacks,
    updateFeedbackStatus,
    deleteFeedback
} = require('../controllers/feedbackController');
const auth = require('../middleware/authMiddleware');

// Public route - anyone can submit feedback
router.post('/', createFeedback);

// Admin routes - require authentication and admin role
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
};

router.get('/', auth, isAdmin, getAllFeedbacks);
router.put('/:id', auth, isAdmin, updateFeedbackStatus);
router.delete('/:id', auth, isAdmin, deleteFeedback);

module.exports = router;
