const jwt = require("jsonwebtoken");
const User = require("../model/User");

// Verify token and get logged-in user
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Not authorized, please login",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired, please login again",
      });
    }

    return res.status(401).json({
      message: "Invalid token",
    });
  }
};

// Allow only specified roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: ADMIN role required",
      });
    }

    next();
  };
};

// Allow user to access own profile or Admin to access any profile
const ownProfileOrAdmin = (req, res, next) => {
  if (
    req.user.role === "ADMIN" ||
    req.user._id.toString() === req.params.id
  ) {
    return next();
  }

  return res.status(403).json({
    message: "You can only access your own profile",
  });
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
};