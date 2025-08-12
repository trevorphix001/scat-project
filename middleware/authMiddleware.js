
exports.isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    
    return next();
  }
  
  res.redirect('/login');
};


exports.isTeacher = (req, res, next) => {
  if (req.session.role === 'teacher') {
    
    return next();
  }
  
  res.status(403).send('Access Denied: You do not have permission to view this page.');
};


exports.isStudent = (req, res, next) => {
  if (req.session.role === 'student') {
    return next(); 
  }
  
  res.status(403).send('Access Denied: You do not have permission to view this page.');
};