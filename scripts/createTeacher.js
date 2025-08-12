const mongoose = require('mongoose');
const User = require('../models/User'); 
const mongoDB_URL = 'mongodb://127.0.0.1:27017/scat_db';

const createTeacher = async () => {
  await mongoose.connect(mongoDB_URL);
  console.log('Database connected for seeding teacher.');

  try {
    const teacherExists = await User.findOne({ role: 'teacher' });
    if (teacherExists) {
      console.log('A teacher account already exists.');
      return;
    }

    const teacher = new User({
      name: 'Admin Teacher',
      email: 'teacher@example.com',
      password: 'password123', 
      role: 'teacher',
      subject: 'General'
    });

    await teacher.save();
    console.log('Teacher account created successfully!');
    console.log('Email: teacher@example.com');
    console.log('Password: password123');

  } catch (error) {
    console.error('Error creating teacher:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Database disconnected.');
  }
};

createTeacher();