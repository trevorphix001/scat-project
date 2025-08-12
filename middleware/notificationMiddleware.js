const Course = require('../models/Course');
const Assignment = require('../models/Assignment');

exports.loadNotifications = async (req, res, next) => {
  
  if (req.session && req.session.role === 'teacher') {
    try {
      
      const courses = await Course.find({ teacherId: req.session.userId });
      const courseIds = courses.map(course => course._id);

      
      const pendingAssignments = await Assignment.find({
        courseId: { $in: courseIds },
        status: { $ne: 'Graded' } 
      }).sort({ dueDate: 1 });

      
      res.locals.notifications = pendingAssignments;
    } catch (error) {
      console.error("Error loading notifications:", error);
      res.locals.notifications = []; 
    }
  }
  next(); 
};