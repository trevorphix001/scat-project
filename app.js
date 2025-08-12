// --- 1. IMPORTS ---
// All 'require' statements go at the top.
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const authRoutes = require('./routes/authRoutes');
const teacherRoutes = require('./routes/teacherRoutes');

// --- 2. APP INITIALIZATION ---
// Create the Express app right after imports.
const app = express();
const PORT = 3000;

// --- 3. DATABASE CONNECTION ---
// Connect to your MongoDB database.
const mongoDB_URL = 'mongodb://127.0.0.1:27017/scat_db';
mongoose.connect(mongoDB_URL)
  .then(() => {
    console.log('Successfully connected to MongoDB!');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });

// --- 4. MIDDLEWARE SETUP ---
// Configure your app AFTER it has been created.
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'a-very-strong-secret-key-for-scat',
  resave: false,
  saveUninitialized: true
}));

// --- 5. ROUTES ---
// Tell your app to use your route files.
app.use('/', authRoutes);
app.use('/teacher', teacherRoutes);
// We will add student routes here later:
// app.use('/student', studentRoutes);

// --- 6. START SERVER ---
// The very last step is to start the server.
app.listen(PORT, () => {
  console.log(`SCAT server is running on http://localhost:${PORT}`);
});

// In app.js, import the new student routes at the top
const studentRoutes = require('./routes/studentRoutes');

// Add this line in the "ROUTES" section
app.use('/student', studentRoutes);

// At the top with other imports
const notificationMiddleware = require('./middleware/notificationMiddleware');

// In the MIDDLEWARE section, BEFORE your routes
app.use(notificationMiddleware.loadNotifications);