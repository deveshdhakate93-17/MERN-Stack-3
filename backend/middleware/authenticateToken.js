const { verifyToken } = require('../config/jwt');

/**
 * Express middleware: verify the JWT from the httpOnly cookie.
 * On success, attaches the decoded payload to req.user.
 * On failure, returns 401 Unauthorized.
 */
const authenticateToken = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.',
    });
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, email, iat, exp }
    next();
  } catch (error) {
    // Token expired or tampered
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }
};

module.exports = authenticateToken;
