const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'Trip', required: true },
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, enum: ['Food', 'Transport', 'Lodging', 'Activity', 'Other'], default: 'Other' },
    paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Who paid
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);
