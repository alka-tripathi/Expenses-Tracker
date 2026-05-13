const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const totalExpenses = require('./controllers/totalExController');

dotenv.config();
connectDB();
const app = express();
app.use(express.json());

app.use(cookieParser());

//configure cors to allow requests from the frontend
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
const PORT = process.env.PORT || 5000;

//importing routes
app.get('/', (req, res) => {
  res.send('Welcome to the Expense Tracker API');
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
