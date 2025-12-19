const express = require('express');
const router = express.Router();
const {
    getPhotos,
    addPhoto,
    updatePhoto,
    deletePhoto
} = require('../controllers/photoController');
const auth = require('../middleware/authMiddleware');

// All routes require authentication
router.get('/:tripId', auth, getPhotos);
router.post('/', auth, addPhoto);
router.put('/:id', auth, updatePhoto);
router.delete('/:id', auth, deletePhoto);

module.exports = router;
