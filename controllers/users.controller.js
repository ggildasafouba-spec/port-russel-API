/**
 * @file controllers/users.controller.js
 */
const User = require("../models/User");
const bcrypt = require("bcrypt");

/**
 * GET /users/
 */
exports.getAll = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const users = await User.find().select("username email createdAt").sort({ createdAt: -1 }).lean();

  if (wantsHtml) return res.render("users", { users, error: null });
  return res.json(users);
};

/**
 * GET /users/:email
 */
exports.getOneByEmail = async (req, res) => {
  const email = String(req.params.email).toLowerCase().trim();
  const user = await User.findOne({ email }).select("username email createdAt").lean();
  if (!user) return res.status(404).json({ error: "Utilisateur introuvable." });
  return res.json(user);
};

/**
 * POST /users/
 */
exports.create = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");

  try {
    const { username, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    
    const created = await User.create({
      username,
      email: String(email).toLowerCase().trim(),
      password: hashed
    });
    return wantsHtml ? res.redirect("/users/") : res.status(201).json({ id: created._id, email: created.email });
  } catch (e) {
    console.log(e)
    if (wantsHtml) {
      const users = await User.find().select("username email createdAt").sort({ createdAt: -1 }).lean();
      return res.status(400).render("users", { users, error: "Création impossible." });
    }
    return res.status(400).json({ error: "Création impossible." });
  }
};

/**
 * PUT /users/:email
 */
exports.updateByEmail = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const email = String(req.params.email).toLowerCase().trim();

  const update = {};
  if (req.body.username) update.username = req.body.username;
  if (req.body.password) update.password = await bcrypt.hash(req.body.password, 10);

  const updated = await User.findOneAndUpdate({ email }, { $set: update }, { new: true });
  if (!updated) {
    return wantsHtml ? res.redirect("/users/") : res.status(404).json({ error: "Utilisateur introuvable." });
  }

  return wantsHtml ? res.redirect("/users/") : res.json({ email: updated.email, username: updated.username });
};

/**
 * DELETE /users/:email
 */
exports.removeByEmail = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const email = String(req.params.email).toLowerCase().trim();

  const deleted = await User.findOneAndDelete({ email });
  if (!deleted) {
    return wantsHtml ? res.redirect("/users/") : res.status(404).json({ error: "Utilisateur introuvable." });
  }

  return wantsHtml ? res.redirect("/users/") : res.status(204).send();
};
