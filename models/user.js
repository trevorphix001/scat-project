const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['teacher', 'student'], // The role must be one of these two values
    required: true
  },
  // Field for teachers
  subject: { type: String },
  // Field for students
  gradeLevel: { type: String }
}, { timestamps: true }); // This automatically adds 'createdAt' and 'updatedAt' fields

const bcrypt = require('bcrypt'); // Import bcrypt at the top of the file

// ... (your userSchema definition is here) ...

// This function will run automatically before a user document is saved
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) {
    return next();
  }

  try {
    
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});




const User = mongoose.model('User', userSchema);

module.exports = User;

