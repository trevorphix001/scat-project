const User = require('../models/User');
const bcrypt = require('bcrypt');


exports.getLoginPage = (req, res) => {
  res.render('login');
};


exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send('Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send('Invalid email or password.');
    }

    
    req.session.userId = user._id;
    req.session.role = user.role;

    // Redirect based on the user's role
    if (user.role === 'teacher') {
      res.redirect('/teacher/dashboard');
    } else {
      res.redirect('/student/dashboard');
    }
  } catch (error) {
    res.status(500).send('Server error.');
  }
};


exports.logoutUser = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.redirect('/'); 
    }
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};