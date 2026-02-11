/**
 * @file routes/reservations.routes.js
 */
const router = require("express").Router();
const auth = require("../middlewares/auth");
const ctrl = require("../controllers/reservations.controller");

// EXACTEMENT comme dans le brief (y compris "catway" au singulier)
router.get("/catways/:id/reservations", auth, ctrl.getAllForCatway);
router.get("/catway/:id/reservations/:idReservation", auth, ctrl.getOne);
router.post("/catways/:id/reservations", auth, ctrl.createForCatway);
router.put("/catways/:id/reservations", auth, ctrl.updateForCatway);
router.delete("/catway/:id/reservations/:idReservation", auth, ctrl.remove);

module.exports = router;
