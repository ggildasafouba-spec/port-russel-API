/**
 * @file controllers/dashboard.controller.js
 * @description Tableau de bord exigé.
 */
const User = require("../models/User");
const Reservation = require("../models/Reservation");

exports.dashboard = async (req, res) => {
  const user = await User.findById(req.user.id).select("username email");
  const now = new Date();

  const currentReservations = await Reservation.find({
    startDate: { $lte: now },
    endDate: { $gte: now }
  })
    .sort({ startDate: 1 })
    .lean();

  res.render("dashboard", { user, today: now, currentReservations });
};
