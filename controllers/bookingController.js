const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    try {
        const { tripId, type, details, price } = req.body;

        // Simulate payment processing / external API call here

        const booking = new Booking({
            tripId,
            userId: req.user.userId,
            type,
            details,
            price,
            status: 'Confirmed'
        });

        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getBookings = async (req, res) => {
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
            return res.status(403).json({ message: 'Not authorized to view bookings' });
        }

        const bookings = await Booking.find({ tripId });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
