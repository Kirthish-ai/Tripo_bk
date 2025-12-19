const express = require('express');
const router = express.Router();
const { addActivity, getItinerary, deleteActivity } = require('../controllers/itineraryController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, addActivity);
router.get('/:tripId', auth, getItinerary);
router.put('/:tripId/:itineraryId/:activityId', auth, require('../controllers/itineraryController').updateActivity);
router.delete('/:tripId/:itineraryId/:activityId', auth, deleteActivity);


module.exports = router;
