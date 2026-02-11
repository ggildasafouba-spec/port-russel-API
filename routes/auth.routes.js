/**
 * @file routes/auth.routes.js
 */
const router = require("express").Router();
const ctrl = require("../controllers/auth.controller");
const auth = require("../middlewares/auth");
const dashboardCtrl = require("../controllers/dashboard.controller");

router.post("/login", ctrl.login);
router.get("/logout", ctrl.logout);

router.get("/dashboard", auth, dashboardCtrl.dashboard);

module.exports = router;
