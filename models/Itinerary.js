const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
    time: { type: String }, // e.g. "10:00 AM"
    description: { type: String, required: true },
    type: { type: String, enum: ['activity', 'flight', 'hotel', 'food', 'other'], default: 'activity' },
    location: { type: String },
    cost: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false }
});

const ItinerarySchema = new mongoose.Schema({
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    date: { type: Date, required: true },
    dayNumber: { type: Number }, // Optional, useful for display
    activities: [ActivitySchema]
}, { timestamps: true });

module.exports = mongoose.model('Itinerary', ItinerarySchema);
