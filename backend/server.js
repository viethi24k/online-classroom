require('dotenv').config();
require('express-async-errors');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { errorHandler } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/courseRoutes'));
app.use('/api', require('./routes/assignmentRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('MongoDB connected');
  app.listen(process.env.PORT || 5000, () => console.log('Server chạy tại cổng ' + (process.env.PORT || 5000)));
}).catch(e => console.error(e));
