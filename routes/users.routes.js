/**
 * @file routes/users.routes.js
 */
const router = require("express").Router();
const auth = require("../middlewares/auth");
const ctrl = require("../controllers/users.controller");

// Liste utilisateurs (protégé)
router.get("/users/", auth, ctrl.getAll);

// Détail utilisateur (protégé)
router.get("/users/:email", auth, ctrl.getOneByEmail);

// ✅ Création utilisateur (PAS protégé)
router.post("/users/", ctrl.create);

// Modifier utilisateur (protégé)
router.put("/users/:email", auth, ctrl.updateByEmail);

// Supprimer utilisateur (protégé)
router.delete("/users/:email", auth, ctrl.removeByEmail);

module.exports = router;
