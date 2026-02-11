/**
 * @file middlewares/auth.js
 * @description Middleware d'authentification JWT via cookie "token".
 */
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect("/");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (e) {
    return res.redirect("/");
  }
};
