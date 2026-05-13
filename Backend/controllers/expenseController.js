const Expense= require('../models/Expense');


//add expense
const addExpense=async(req,res)=>{
    try{
        const {title,amount,category,dat}=req.body;
        const expense=await Expense.create({
            title,
            amount,
            category,
            date,
            user:req.user,  //user id from auth middleware
        });
        res.status(201).json({
            message:'Expenses added successfully',
            expense,
        })
    }catch(error){
        res.status(500).json({
            message:error.message,
        })
    }
}


//get expenses
const getExpensed=a