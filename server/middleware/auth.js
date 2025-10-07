const jwt = require("jsonwebtoken")
const User = require("../models/User")

// Middleware to authenticate any logged-in user
const auth = async (req, res, next) => {
  try {
    // Looks for the token in the Authorization header (e.g., "Bearer <token>")
    // This is more common for APIs than using cookies.
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies.authToken) { // Fallback to cookies if you use them
        token = req.cookies.authToken
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No token provided, authorization denied",
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key")

    // Check if user still exists
    const user = await User.findById(decoded.userId || decoded.id).select("-password")
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Token is not valid, user not found",
      })
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
      })
    }

    req.user = user // Attach the full user object to the request
    next()
  } catch (error) {
    console.error("Auth middleware error:", error)
    res.status(401).json({
      success: false,
      message: "Token is not valid or has expired",
    })
  }
}

// Middleware to authorize only admins
const adminAuth = (req, res, next) => {
  // This middleware should run AFTER the 'auth' middleware
  if (req.user && req.user.role === "admin") {
    next()
  } else {
    return res.status(403).json({
        success: false,
        message: "Access denied. Admin privileges required.",
    });
  }
}

module.exports = { auth, adminAuth }
