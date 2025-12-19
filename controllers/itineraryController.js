const Itinerary = require('../models/Itinerary');

exports.addActivity = async (req, res) => {
    try {
        const { tripId, date, time, description, type, location, cost } = req.body;

        // Ensure date matches the itinerary document
        // In a real app we might normalize date to midnight
        let itinerary = await Itinerary.findOne({ tripId, date });

        if (!itinerary) {
            itinerary = new Itinerary({ tripId, date, activities: [] });
        }

        const newActivity = { time, description, type, location, cost };
        itinerary.activities.push(newActivity);
        await itinerary.save();

        res.json(itinerary);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getItinerary = async (req, res) => {
    try {
        const { tripId } = req.params;

        // Verify user has access to this trip
        const Trip = require('../models/Trip');
        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }

        // Check if user is owner or collaborator
        const isOwner = trip.userId.toString() === req.user.userId;
        const isCollaborator = trip.collaborators.some(c => c.toString() === req.user.userId);

        if (!isOwner && !isCollaborator) {
            return res.status(403).json({ message: 'Not authorized to view this itinerary' });
        }

        const itinerary = await Itinerary.find({ tripId }).sort({ date: 1 });
        res.json(itinerary);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.deleteActivity = async (req, res) => {
    try {
        const { tripId, itineraryId, activityId } = req.params;

        const itinerary = await Itinerary.findOne({ _id: itineraryId, tripId });
        if (!itinerary) return res.status(404).json({ message: 'Itinerary not found' });

        itinerary.activities = itinerary.activities.filter(a => a._id.toString() !== activityId);
        await itinerary.save();

        res.json(itinerary);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Update activity (e.g. dragging to new date or changing details)
exports.updateActivity = async (req, res) => {
    try {
        const { tripId, itineraryId, activityId } = req.params;
        const updates = req.body; // { date, time, description... }

        const sourceItinerary = await Itinerary.findOne({ _id: itineraryId, tripId });
        if (!sourceItinerary) return res.status(404).json({ message: 'Itinerary not found' });

        const activityIndex = sourceItinerary.activities.findIndex(a => a._id.toString() === activityId);
        if (activityIndex === -1) return res.status(404).json({ message: 'Activity not found' });

        const activity = sourceItinerary.activities[activityIndex];

        // If date changed, move to new itinerary
        if (updates.date && new Date(updates.date).toDateString() !== new Date(sourceItinerary.date).toDateString()) {
            // Remove from source
            sourceItinerary.activities.splice(activityIndex, 1);
            await sourceItinerary.save();

            // Add to target
            let targetItinerary = await Itinerary.findOne({ tripId, date: updates.date });
            if (!targetItinerary) {
                targetItinerary = new Itinerary({ tripId, date: updates.date, activities: [] });
            }
            // Update fields
            const movedActivity = { ...activity.toObject(), ...updates };
            delete movedActivity._id; // New ID will be generated or keep old? Mongoose subdocs get new IDs usually unless forced.
            // keeping same ID might be tricky if not careful, simplicity => new ID or copy carefully.
            // Let's just push details.

            targetItinerary.activities.push(movedActivity);
            await targetItinerary.save();

            return res.json({ source: sourceItinerary, target: targetItinerary });
        } else {
            // Same day update
            Object.keys(updates).forEach(key => {
                if (key !== 'date') activity[key] = updates[key];
            });
            await sourceItinerary.save();
            return res.json({ source: sourceItinerary });
        }

    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
}
