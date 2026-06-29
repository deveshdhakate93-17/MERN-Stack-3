const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-fallback-secret-change-me';
const JWT_EXPIRES_IN = '1h';

/**
 * Sign a JWT with the given payload.
 * @param {{ id: string, email: string }} payload
 * @returns {string} signed token
 */
const signToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * Verify and decode a JWT.
 * @param {string} token
 * @returns {object} decoded payload
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

/**
 * Cookie options for the auth token.
 * httpOnly prevents JS access (XSS protection).
 * sameSite: 'lax' mitigates CSRF on most cross-site requests.
 * secure: true in production ensures HTTPS-only transmission.
 * maxAge matches the JWT expiration (1 hour).
 */
const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 60 * 60 * 1000, // 1 hour in milliseconds
};

module.exports = { signToken, verifyToken, cookieOptions };
