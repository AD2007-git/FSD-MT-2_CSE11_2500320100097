const express = require('express');
const mongoose = require('mongoose');
const roomRoutes = require('./Routes/roomroutes');

const app = express();
app.use(express.json());

// Connect to local MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/hotelDB')
  .then(() => console.log('Connected to MongoDB!'))
  .catch((err) => console.log('Database error:', err));

// Use Room routes
app.use('/api/rooms', roomRoutes);

// Start the server
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
