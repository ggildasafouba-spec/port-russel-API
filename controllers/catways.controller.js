/**
 * @file controllers/catways.controller.js
 */
const Catway = require("../models/Catway");

/**
 * GET /catways
 */
exports.getAll = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const catways = await Catway.find().sort({ catwayNumber: 1 }).lean();

  if (wantsHtml) return res.render("catways", { catways, error: null });
  return res.json(catways);
};

/**
 * GET /catways/:id  (id = numéro catway)
 */
exports.getOne = async (req, res) => {
  const id = Number(req.params.id);
  const catway = await Catway.findOne({ catwayNumber: id }).lean();
  if (!catway) return res.status(404).json({ error: "Catway introuvable." });
  return res.json(catway);
};

/**
 * POST /catways
 */
exports.create = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;
    const created = await Catway.create({
      catwayNumber: Number(catwayNumber),
      catwayType,
      catwayState
    });
    return wantsHtml ? res.redirect("/catways") : res.status(201).json(created);
  } catch (e) {
    if (wantsHtml) {
      const catways = await Catway.find().sort({ catwayNumber: 1 }).lean();
      return res.status(400).render("catways", { catways, error: "Création impossible." });
    }
    return res.status(400).json({ error: "Création impossible." });
  }
};

/**
 * PUT /catways/:id
 * => seulement catwayState modifiable (brief)
 */
exports.updateStateOnly = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);
  const { catwayState } = req.body;

  const updated = await Catway.findOneAndUpdate(
    { catwayNumber: id },
    { $set: { catwayState } },
    { new: true }
  );

  if (!updated) {
    return wantsHtml ? res.redirect("/catways") : res.status(404).json({ error: "Catway introuvable." });
  }

  return wantsHtml ? res.redirect("/catways") : res.json(updated);
};

/**
 * DELETE /catways/:id
 */
exports.remove = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);

  const deleted = await Catway.findOneAndDelete({ catwayNumber: id });
  if (!deleted) {
    return wantsHtml ? res.redirect("/catways") : res.status(404).json({ error: "Catway introuvable." });
  }

  return wantsHtml ? res.redirect("/catways") : res.status(204).send();
};
