const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/contact', contactRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Nandhini Portfolio Backend API is running 🚀",
    health: "/api/health"
  });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('💡 Tip: Start MongoDB locally or set MONGO_URI in .env');
    // Start server anyway (contact form will fail without DB)
    app.listen(PORT, () => {
      console.log(`⚠️  Server running on http://localhost:${PORT} (no DB)`);
    });
  });
