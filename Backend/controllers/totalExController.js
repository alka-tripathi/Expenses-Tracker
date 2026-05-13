const Expense = require('../models/Expense');

const totalExpenses = async (req, res) => {
  const expenses = await Expense.find({ user: req.user });

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  res.json({ total });
};

module.exports = totalExpenses;
