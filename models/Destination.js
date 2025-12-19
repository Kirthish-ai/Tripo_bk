const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String },
    popularAttractions: [String],
    bestTimeToVisit: String,
    averageCost: Number,
    imageUrl: String,
    featured: { type: Boolean, default: false },
    tags: [String], // beach, mountain, city, historical, etc.
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Destination', destinationSchema);
