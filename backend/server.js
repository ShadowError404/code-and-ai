// Load environment variables
require('dotenv').config();

// Import packages
const express = require('express');
const cors = require('cors');
// const path = require('path');
const db = require('./config/db');


// Import routes
const postsRoutes = require('./routes/posts');
const categoryRoutes = require('./routes/category')
const authRoutes = require('./routes/authRoutes')
// Create Express app
const app = express();

// import static files
app.use('/uploads', express.static('uploads'));

// Configuration
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); 
app.use(express.json())
// API Routes
app.use('/api/posts', postsRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Code & AI Backend is running! 🚀' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});