const Message = require('../models/Message');

// Get all messages for a trip
exports.getMessages = async (req, res) => {
    try {
        const messages = await Message.find({ tripId: req.params.tripId })
            .populate('userId', 'username email')
            .sort({ createdAt: 1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Send a message
exports.sendMessage = async (req, res) => {
    try {
        const { message } = req.body;
        const newMessage = new Message({
            tripId: req.params.tripId,
            userId: req.user.userId,
            message,
            type: 'message'
        });
        await newMessage.save();

        // Populate user info before sending response
        const populatedMessage = await Message.findById(newMessage._id)
            .populate('userId', 'username email');

        res.status(201).json(populatedMessage);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Create system message (for join notifications)
exports.createSystemMessage = async (tripId, userId, message) => {
    try {
        const systemMessage = new Message({
            tripId,
            userId,
            message,
            type: 'system'
        });
        await systemMessage.save();
        return systemMessage;
    } catch (err) {
        console.error('Failed to create system message:', err);
    }
};
