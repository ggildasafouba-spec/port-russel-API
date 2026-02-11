/**
 * @file controllers/auth.controller.js
 */
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/**
 * POST /login
 */
exports.login = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");

  const { email, password } = req.body;
  if (!email || !password) {
    return wantsHtml
      ? res.status(400).render("login", { error: "Email et mot de passe requis." })
      : res.status(400).json({ error: "Email et mot de passe requis." });
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user) {
    return wantsHtml
      ? res.status(401).render("login", { error: "Identifiants invalides." })
      : res.status(401).json({ error: "Identifiants invalides." });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return wantsHtml
      ? res.status(401).render("login", { error: "Identifiants invalides." })
      : res.status(401).json({ error: "Identifiants invalides." });
  }

  const token = jwt.sign(
    { id: user._id.toString(), email: user.email, username: user.username },
    process.env.JWT_SECRET
  );

  res.cookie("token", token, { httpOnly: true });

  return wantsHtml ? res.redirect("/dashboard") : res.json({ token });
};

/**
 * GET /logout
 */
exports.logout = (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  res.clearCookie("token");
  return wantsHtml ? res.redirect("/") : res.status(204).send();
};
