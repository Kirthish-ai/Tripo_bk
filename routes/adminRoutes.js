const express = require('express');
const router = express.Router();
const {
    getStats,
    getDestinations,
    createDestination,
    updateDestination,
    deleteDestination,
    getPartnerships,
    createPartnership,
    updatePartnership,
    deletePartnership
} = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
};

// Stats
router.get('/stats', auth, isAdmin, getStats);

// Destinations
router.get('/destinations', auth, isAdmin, getDestinations);
router.post('/destinations', auth, isAdmin, createDestination);
router.put('/destinations/:id', auth, isAdmin, updateDestination);
router.delete('/destinations/:id', auth, isAdmin, deleteDestination);

// Partnerships
router.get('/partnerships', auth, isAdmin, getPartnerships);
router.post('/partnerships', auth, isAdmin, createPartnership);
router.put('/partnerships/:id', auth, isAdmin, updatePartnership);
router.delete('/partnerships/:id', auth, isAdmin, deletePartnership);

module.exports = router;
