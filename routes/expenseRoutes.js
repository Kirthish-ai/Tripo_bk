const express = require('express');
const router = express.Router();
const { addExpense, getExpenses, deleteExpense } = require('../controllers/expenseController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, addExpense);
router.get('/:tripId', auth, getExpenses);
router.delete('/:id', auth, deleteExpense);

module.exports = router;
