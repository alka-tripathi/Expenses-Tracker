const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');

router.post('/add', protect, addExpense);
router.get('/get', protect, getExpenses);
router.put('/update/:id', protect, updateExpense);
router.delete('/delete/:id', protect, deleteExpense);

//router.get('/total', protect, totalExpenses);

module.exports = router;
