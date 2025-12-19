const mongoose = require('mongoose');

const partnershipSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['Hotel', 'Restaurant', 'Tour Operator', 'Transport', 'Other'], required: true },
    location: { type: String, required: true },
    contactEmail: String,
    contactPhone: String,
    website: String,
    discountOffered: String,
    description: String,
    logoUrl: String,
    active: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Partnership', partnershipSchema);
