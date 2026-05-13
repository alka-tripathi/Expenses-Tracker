const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  try {
    // get token from cookies
    const token = req.cookies.token;

    // check token exists
    if (!token) {
      return res.status(401).json({
        message: 'Not authorized, no token',
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // save user id in request
    req.user = decoded.id;

    next();
  } catch (error) {
    res.status(401).json({
      message: 'Token failed',
    });
  }
};

module.exports = protect;
