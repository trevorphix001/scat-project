
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Course = require('../models/Course');
const Assignment = require('../models/Assignment');


exports.getTeacherDashboard = async (req, res) => {
  try {
    const courses = await Course.find({ teacherId: req.session.userId });
    const courseIds = courses.map(course => course._id);

    const recentActivity = await Assignment.find({ courseId: { $in: courseIds } })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('assignedTo', 'name')
      .populate('courseId', 'title');

    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCourses = courses.length;
    const totalAssignments = await Assignment.countDocuments({ courseId: { $in: courseIds } });

    res.render('teacher/dashboard', {
      title: 'Teacher Dashboard',
      stats: {
        students: totalStudents,
        courses: totalCourses,
        assignments: totalAssignments
      },
      recentActivity: recentActivity
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).send('Server Error');
  }
};


exports.getStudentsPage = async (req, res) => {
  try {
    const searchTerm = req.query.search || '';
    let filter = { role: 'student' };

    if (searchTerm) {
      filter.name = { $regex: searchTerm, $options: 'i' };
    }

    const students = await User.find(filter);

    res.render('teacher/manage-students', {
      title: 'Manage Students',
      students: students,
      searchTerm: searchTerm
    });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.getAddStudentForm = (req, res) => {
  res.render('teacher/add-student', { title: 'Add Student' });
};

exports.addStudent = async (req, res) => {
  try {
    const newStudent = new User({ ...req.body, role: 'student' });
    await newStudent.save();
    res.redirect('/teacher/students');
  } catch (error) {
    res.status(500).send('Failed to add student. Email may be in use.');
  }
};

exports.getEditStudentForm = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    res.render('teacher/edit-student', { title: 'Edit Student', student: student });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { name, email, gradeLevel, password } = req.body;
    const updatedData = { name, email, gradeLevel };
    if (password) {
      updatedData.password = await bcrypt.hash(password, 10);
    }
    await User.findByIdAndUpdate(req.params.id, updatedData);
    res.redirect('/teacher/students');
  } catch (error) {
    res.status(500).send('Failed to update student.');
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/teacher/students');
  } catch (error) {
    res.status(500).send('Failed to delete student.');
  }
};

// --- 4. COURSE MANAGEMENT ---
exports.getCoursesPage = async (req, res) => {
  try {
    const courses = await Course.find({ teacherId: req.session.userId });
    res.render('teacher/manage-courses', { title: 'Manage Courses', courses: courses });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.getAddCourseForm = (req, res) => {
  res.render('teacher/add-course', { title: 'Create Course' });
};

exports.addCourse = async (req, res) => {
  try {
    const newCourse = new Course({ ...req.body, teacherId: req.session.userId });
    await newCourse.save();
    res.redirect('/teacher/courses');
  } catch (error) {
    res.status(500).send('Failed to add course. Course code may be in use.');
  }
};

exports.getEditCourseForm = async (req, res) => {
  try {
    const course = await Course.findOne({ _id: req.params.id, teacherId: req.session.userId });
    if (!course) return res.status(404).send('Course not found.');
    res.render('teacher/edit-course', { title: 'Edit Course', course: course });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.updateCourse = async (req, res) => {
  try {
    await Course.findOneAndUpdate({ _id: req.params.id, teacherId: req.session.userId }, req.body);
    res.redirect('/teacher/courses');
  } catch (error) {
    res.status(500).send('Failed to update course.');
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    await Assignment.deleteMany({ courseId: courseId });
    await Course.findOneAndDelete({ _id: courseId, teacherId: req.session.userId });
    res.redirect('/teacher/courses');
  } catch (error) {
    res.status(500).send('Failed to delete course.');
  }
};

// --- 5. ASSIGNMENT MANAGEMENT ---
exports.getCourseDetailPage = async (req, res) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findOne({ _id: courseId, teacherId: req.session.userId });
    if (!course) return res.status(404).send('Course not found.');

    const assignments = await Assignment.find({ courseId: courseId }).populate('assignedTo', 'name');
    const students = await User.find({ role: 'student' });

    res.render('teacher/course-detail', {
      title: course.title,
      course,
      assignments,
      students
    });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.addAssignment = async (req, res) => {
  try {
    const newAssignment = new Assignment({ ...req.body });
    await newAssignment.save();
    res.redirect(`/teacher/courses/view/${req.body.courseId}`);
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.getEditAssignmentForm = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    res.render('teacher/edit-assignment', { title: 'Edit Assignment', assignment: assignment });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body);
    res.redirect(`/teacher/courses/view/${assignment.courseId}`);
  } catch (error) {
    res.status(500).send('Failed to update assignment.');
  }
};

exports.deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findByIdAndDelete(req.params.id);
    res.redirect(`/teacher/courses/view/${assignment.courseId}`);
  } catch (error) {
    res.status(500).send('Failed to delete assignment.');
  }
};

// --- 6. PROFILE MANAGEMENT ---
exports.getProfilePage = async (req, res) => {
  try {
    const teacher = await User.findById(req.session.userId);
    res.render('teacher/profile', { title: 'My Profile', teacher: teacher });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.updateProfile = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.session.userId, req.body);
    res.redirect('/teacher/profile');
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const teacher = await User.findById(req.session.userId);

    const isMatch = await bcrypt.compare(oldPassword, teacher.password);
    if (!isMatch) return res.status(400).send('Incorrect old password.');

    teacher.password = newPassword;
    await teacher.save();
    res.redirect('/teacher/profile');
  } catch (error) {
    res.status(500).send('Server Error');
  }
};