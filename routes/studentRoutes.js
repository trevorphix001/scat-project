const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { isAuthenticated, isStudent } = require('../middleware/authMiddleware');


router.use(isAuthenticated, isStudent);


router.get('/dashboard', studentController.getStudentDashboard);
router.get('/assignments/view/:id', studentController.getAssignmentDetailPage);
router.post('/assignments/update/:id', studentController.updateAssignmentStatus);


router.get('/profile', studentController.getProfilePage);
router.post('/profile/update', studentController.updateProfile);
router.post('/profile/password', studentController.updatePassword);

module.exports = router;