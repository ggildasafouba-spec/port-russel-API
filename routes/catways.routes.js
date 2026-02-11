/**
 * @file routes/catways.routes.js
 */
const router = require("express").Router();
const auth = require("../middlewares/auth");
const ctrl = require("../controllers/catways.controller");

router.get("/catways", auth, ctrl.getAll);
router.get("/catways/:id", auth, ctrl.getOne);
router.post("/catways", auth, ctrl.create);
router.put("/catways/:id", auth, ctrl.updateStateOnly);
router.delete("/catways/:id", auth, ctrl.remove);

module.exports = router;
