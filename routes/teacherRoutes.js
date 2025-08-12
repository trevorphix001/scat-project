const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { isAuthenticated, isTeacher } = require('../middleware/authMiddleware');


router.use(isAuthenticated, isTeacher);


router.get('/dashboard', teacherController.getTeacherDashboard);


router.get('/students', teacherController.getStudentsPage);
router.get('/students/add', teacherController.getAddStudentForm);
router.post('/students/add', teacherController.addStudent);
router.get('/students/edit/:id', teacherController.getEditStudentForm);
router.post('/students/update/:id', teacherController.updateStudent);
router.post('/students/delete/:id', teacherController.deleteStudent);


router.get('/courses', teacherController.getCoursesPage);
router.get('/courses/add', teacherController.getAddCourseForm);
router.post('/courses/add', teacherController.addCourse);
router.get('/courses/edit/:id', teacherController.getEditCourseForm);
router.post('/courses/update/:id', teacherController.updateCourse);
router.post('/courses/delete/:id', teacherController.deleteCourse);


router.get('/courses/view/:id', teacherController.getCourseDetailPage);
router.post('/assignments/add', teacherController.addAssignment);
router.get('/assignments/edit/:id', teacherController.getEditAssignmentForm);
router.post('/assignments/update/:id', teacherController.updateAssignment);
router.post('/assignments/delete/:id', teacherController.deleteAssignment);


router.get('/profile', teacherController.getProfilePage);
router.post('/profile/update', teacherController.updateProfile);
router.post('/profile/password', teacherController.updatePassword);


module.exports = router;