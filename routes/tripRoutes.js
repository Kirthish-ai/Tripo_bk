const express = require('express');
const router = express.Router();
const { createTrip, getTrips, getTrip, deleteTrip, addCollaborator, updateTrip, getTripPreview, removeCollaborator } = require('../controllers/tripController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, createTrip);
router.get('/', auth, getTrips);
router.get('/:id/preview', getTripPreview); // No auth required, uses token
router.get('/:id', auth, getTrip);
router.put('/:id', auth, updateTrip);
router.delete('/:id', auth, deleteTrip);
router.post('/:id/collaborators', auth, addCollaborator);
router.delete('/:id/collaborators/:collaboratorId', auth, removeCollaborator);

module.exports = router;
