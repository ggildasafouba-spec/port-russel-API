/**
 * @file models/Reservation.js
 */
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    catwayNumber: { type: Number, required: true, min: 1 },
    clientName: { type: String, required: true, trim: true, minlength: 2 },
    boatName: { type: String, required: true, trim: true, minlength: 2 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reservation", reservationSchema);
