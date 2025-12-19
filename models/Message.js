const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['message', 'system'], default: 'message' } // system for join notifications
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);
