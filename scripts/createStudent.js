const mongoose = require('mongoose');
const User = require('../models/User');
const mongoDB_URL = 'mongodb://127.0.0.1:27017/scat_db';

const createStudent = async () => {
  await mongoose.connect(mongoDB_URL);
  console.log('Database connected for seeding student.');

  try {
    const studentExists = await User.findOne({ email: 'student@example.com' });
    if (studentExists) {
      console.log('Student account already exists.');
      return;
    }

    const student = new User({
      name: 'Test Student',
      email: 'student@example.com',
      password: 'password123', 
      role: 'student',
      gradeLevel: '10'
    });

    await student.save();
    console.log('Student account created successfully!');

  } catch (error) {
    console.error('Error creating student:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Database disconnected.');
  }
};

createStudent();