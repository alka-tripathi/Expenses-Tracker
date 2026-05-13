const Expense = require('../models/Expense');

//add expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, dat } = req.body;
    const expense = await Expense.create({
      title,
      amount,
      category,
      date,
      user: req.user, //user id from auth middleware
    });
    if (!title || !amount || !category) {
      return res.status(400).json({
        message: 'All fields are required',
      });
    }
    console.log('Added Expense:', expense);
    res.status(201).json({
      message: 'Expenses added successfully',
      expense,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get expenses
const getExpenses = async (req, res) => {
  try {
    const expense = await Expense.find({
      user: req.user,
    }).sort({ createdAt: -1 });
    console.log('Fetched Expenses:', expense);
    res.status(200).json(expense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//update expenses
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({
        message: 'expense not found',
      });
    }

    //only owner can update
    if (expense.user.toString() != req.user) {
      return res.status(401).json({
        message: 'Not authorized',
      });
    }

    const updateedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    console.log('Updated Expense:', updateedExpense);
    res.status(200).json(updateedExpense);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//delete expenses
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found',
      });
    }

    // only owner can delete
    if (expense.user.toString() !== req.user) {
      return res.status(401).json({
        message: 'Not authorized',
      });
    }

    await expense.deleteOne();
    console.log('Deleted Expense:', expense);
    res.status(200).json({
      message: 'Expense deleted',
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//tota

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};
