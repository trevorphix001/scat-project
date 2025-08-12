
const User = require('../models/User');
const Assignment = require('../models/Assignment');
const bcrypt = require('bcrypt');




exports.getStudentDashboard = async (req, res) => {
  try {
    const assignments = await Assignment.find({ assignedTo: req.session.userId })
      .populate('courseId', 'title')
      .sort({ dueDate: 1 });

    res.render('student/dashboard', {
      title: 'My Dashboard',
      assignments: assignments
    });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};


exports.getAssignmentDetailPage = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('courseId', 'title');
    
    if (!assignment || assignment.assignedTo.toString() !== req.session.userId) {
      return res.status(403).send('Access Denied.');
    }

    res.render('student/assignment-detail', { 
      title: 'Assignment Details', 
      assignment: assignment 
    });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};


exports.updateAssignmentStatus = async (req, res) => {
  try {
    const assignmentId = req.params.id;
    const { status } = req.body;
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment || assignment.assignedTo.toString() !== req.session.userId) {
      return res.status(403).send('Access Denied.');
    }

    assignment.status = status;
    await assignment.save();
    res.redirect('/student/dashboard');
  } catch (error) {
    res.status(500).send('Server Error');
  }
};




exports.getProfilePage = async (req, res) => {
  try {
    const student = await User.findById(req.session.userId);
    res.render('student/profile', { title: 'My Profile', student: student });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};


exports.updateProfile = async (req, res) => {
  try {
    
    const { name, contact, rollNo, semester, department, university } = req.body;
    
    
    await User.findByIdAndUpdate(req.session.userId, 
      { name, contact, rollNo, semester, department, university }
    );
    
    res.redirect('/student/profile');
  } catch (error) {
    res.status(500).send('Server Error');
  }
};


exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const student = await User.findById(req.session.userId);

    const isMatch = await bcrypt.compare(oldPassword, student.password);
    if (!isMatch) {
      return res.status(400).send('Incorrect old password.');
    }

    student.password = newPassword;
    await student.save();

    res.redirect('/student/profile');
  } catch (error) {
    res.status(500).send('Server Error');
  }
};