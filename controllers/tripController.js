const Trip = require('../models/Trip');
const fs = require('fs');

exports.createTrip = async (req, res) => {
    try {
        const { destination, startDate, endDate, coverImage, notes } = req.body;
        const trip = new Trip({
            userId: req.user.userId,
            destination,
            startDate,
            endDate,
            coverImage,
            notes
        });
        await trip.save();
        res.status(201).json(trip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getTrips = async (req, res) => {
    try {
        // Find trips where user is owner OR collaborator
        const trips = await Trip.find({
            $or: [
                { userId: req.user.userId },
                { collaborators: req.user.userId }
            ]
        }).sort({ startDate: 1 });
        res.json(trips);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getTrip = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id)
            .populate('userId', 'username email')
            .populate('collaborators', 'username email');

        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        // Check permission (Owner OR Collaborator)
        // Note: trip.userId will now be an object due to populate, so use trip.userId._id
        const isOwner = trip.userId._id.toString() === req.user.userId;
        const isCollaborator = trip.collaborators.some(c => c._id.toString() === req.user.userId);

        if (!isOwner && !isCollaborator) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        res.json(trip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Preview trip for join link (no auth required, just valid token)
exports.getTripPreview = async (req, res) => {
    try {
        const { id } = req.params;
        const { token } = req.query;

        // Verify token
        if (!token) {
            return res.status(400).json({ message: 'Token required' });
        }

        // Decode and verify token matches trip ID
        try {
            const decodedId = Buffer.from(token, 'base64').toString('utf-8');
            if (decodedId !== id) {
                return res.status(403).json({ message: 'Invalid token' });
            }
        } catch (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }

        const trip = await Trip.findById(id)
            .populate('userId', 'username email')
            .populate('collaborators', 'username email');

        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        res.json(trip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.deleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        if (trip.userId.toString() !== req.user.userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await trip.deleteOne();
        res.json({ message: 'Trip removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.addCollaborator = async (req, res) => {
    try {
        const { email } = req.body;
        const trip = await Trip.findById(req.params.id);

        if (!trip) return res.status(404).json({ message: 'Trip not found' });
        if (trip.userId.toString() !== req.user.userId) return res.status(401).json({ message: 'Not authorized' });

        const userToAdd = await require('../models/User').findOne({ email });
        if (!userToAdd) return res.status(404).json({ message: 'User not found' });

        if (trip.collaborators.includes(userToAdd._id)) {
            return res.status(400).json({ message: 'User already a collaborator' });
        }

        trip.collaborators.push(userToAdd._id);
        await trip.save();

        // Create system message for new member
        const { createSystemMessage } = require('./messageController');
        await createSystemMessage(
            trip._id,
            userToAdd._id,
            `${userToAdd.username} joined the trip`
        );

        // Populate so frontend updates immediately
        const populatedTrip = await Trip.findById(trip._id)
            .populate('userId', 'username email')
            .populate('collaborators', 'username email');

        res.json(populatedTrip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.removeCollaborator = async (req, res) => {
    try {
        const { collaboratorId } = req.params;
        const trip = await Trip.findById(req.params.id);

        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        // Only trip owner can remove collaborators
        if (trip.userId.toString() !== req.user.userId) {
            return res.status(401).json({ message: 'Not authorized. Only trip owner can remove collaborators.' });
        }

        // Remove collaborator from array
        trip.collaborators = trip.collaborators.filter(
            c => c.toString() !== collaboratorId
        );

        await trip.save();

        // Populate so frontend updates immediately
        const populatedTrip = await Trip.findById(trip._id)
            .populate('userId', 'username email')
            .populate('collaborators', 'username email');

        res.json(populatedTrip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.updateTrip = async (req, res) => {
    try {
        const { destination, startDate, endDate, coverImage, notes } = req.body;
        const trip = await Trip.findById(req.params.id);

        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        if (trip.userId.toString() !== req.user.userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        trip.destination = destination || trip.destination;
        trip.startDate = startDate || trip.startDate;
        trip.endDate = endDate || trip.endDate;
        trip.coverImage = coverImage || trip.coverImage;
        trip.notes = notes || trip.notes;

        await trip.save();
        res.json(trip);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
