const Destination = require('../models/Destination');
const Partnership = require('../models/Partnership');
const User = require('../models/User');
const Trip = require('../models/Trip');

// Get admin stats
exports.getStats = async (req, res) => {
    try {
        const [userCount, tripCount, destinationCount, partnerCount] = await Promise.all([
            User.countDocuments(),
            Trip.countDocuments(),
            Destination.countDocuments(),
            Partnership.countDocuments()
        ]);

        res.json({
            users: userCount,
            trips: tripCount,
            destinations: destinationCount,
            partners: partnerCount
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// DESTINATION CRUD
exports.getDestinations = async (req, res) => {
    try {
        const destinations = await Destination.find().sort({ createdAt: -1 });
        res.json(destinations);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.createDestination = async (req, res) => {
    try {
        const destination = new Destination(req.body);
        await destination.save();
        res.status(201).json(destination);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.updateDestination = async (req, res) => {
    try {
        const destination = await Destination.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!destination) return res.status(404).json({ message: 'Destination not found' });
        res.json(destination);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.deleteDestination = async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(req.params.id);
        if (!destination) return res.status(404).json({ message: 'Destination not found' });
        res.json({ message: 'Destination deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// PARTNERSHIP CRUD
exports.getPartnerships = async (req, res) => {
    try {
        const partnerships = await Partnership.find().sort({ createdAt: -1 });
        res.json(partnerships);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.createPartnership = async (req, res) => {
    try {
        const partnership = new Partnership(req.body);
        await partnership.save();
        res.status(201).json(partnership);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.updatePartnership = async (req, res) => {
    try {
        const partnership = await Partnership.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!partnership) return res.status(404).json({ message: 'Partnership not found' });
        res.json(partnership);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.deletePartnership = async (req, res) => {
    try {
        const partnership = await Partnership.findByIdAndDelete(req.params.id);
        if (!partnership) return res.status(404).json({ message: 'Partnership not found' });
        res.json({ message: 'Partnership deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
