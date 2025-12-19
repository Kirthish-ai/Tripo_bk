const Expense = require('../models/Expense');

exports.addExpense = async (req, res) => {
    try {
        const { tripId, description, amount, category } = req.body;

        // Who paid? Assuming current user for now
        const expense = new Expense({
            tripId,
            description,
            amount,
            category,
            paidBy: req.user.userId
        });

        await expense.save();
        res.status(201).json(expense);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.getExpenses = async (req, res) => {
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
            return res.status(403).json({ message: 'Not authorized to view expenses' });
        }

        const expenses = await Expense.find({ tripId }).populate('paidBy', 'username email');
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

exports.deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        await Expense.findByIdAndDelete(id);
        res.json({ message: 'Expense removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
