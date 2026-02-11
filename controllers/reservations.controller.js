/**
 * @file controllers/reservations.controller.js
 */
const Reservation = require("../models/Reservation");

/**
 * GET /catways/:id/reservations
 */
exports.getAllForCatway = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);

  const reservations = await Reservation.find({ catwayNumber: id })
    .sort({ startDate: 1 })
    .lean();

  if (wantsHtml) return res.render("reservations", { catwayNumber: id, reservations, error: null });
  return res.json(reservations);
};

/**
 * GET /catway/:id/reservations/:idReservation
 */
exports.getOne = async (req, res) => {
  const idReservation = req.params.idReservation;
  const reservation = await Reservation.findById(idReservation).lean();
  if (!reservation) return res.status(404).json({ error: "Réservation introuvable." });
  return res.json(reservation);
};

/**
 * POST /catways/:id/reservations
 */
exports.createForCatway = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);

  try {
    const { clientName, boatName, startDate, endDate } = req.body;

    const s = new Date(startDate);
    const e = new Date(endDate);
    if (isNaN(s) || isNaN(e) || e < s) throw new Error("Dates invalides");

    const created = await Reservation.create({
      catwayNumber: id,
      clientName,
      boatName,
      startDate: s,
      endDate: e
    });

    return wantsHtml ? res.redirect(`/catways/${id}/reservations`) : res.status(201).json(created);
  } catch (err) {
    if (wantsHtml) {
      const reservations = await Reservation.find({ catwayNumber: id }).sort({ startDate: 1 }).lean();
      return res.status(400).render("reservations", {
        catwayNumber: id,
        reservations,
        error: "Création impossible (champs/dates)."
      });
    }
    return res.status(400).json({ error: "Création impossible." });
  }
};

/**
 * PUT /catways/:id/reservations
 * (brief sans idReservation dans l'URL)
 * => reservationId dans le body
 */
exports.updateForCatway = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);

  const { reservationId, clientName, boatName, startDate, endDate } = req.body;
  if (!reservationId) {
    return wantsHtml
      ? res.redirect(`/catways/${id}/reservations`)
      : res.status(400).json({ error: "reservationId requis." });
  }

  const update = {};
  if (clientName) update.clientName = clientName;
  if (boatName) update.boatName = boatName;
  if (startDate) update.startDate = new Date(startDate);
  if (endDate) update.endDate = new Date(endDate);

  if (update.startDate && update.endDate && update.endDate < update.startDate) {
    return wantsHtml
      ? res.redirect(`/catways/${id}/reservations`)
      : res.status(400).json({ error: "Dates invalides." });
  }

  const updated = await Reservation.findOneAndUpdate(
    { _id: reservationId, catwayNumber: id },
    { $set: update },
    { new: true }
  );

  if (!updated) {
    return wantsHtml ? res.redirect(`/catways/${id}/reservations`) : res.status(404).json({ error: "Introuvable." });
  }

  return wantsHtml ? res.redirect(`/catways/${id}/reservations`) : res.json(updated);
};

/**
 * DELETE /catway/:id/reservations/:idReservation
 */
exports.remove = async (req, res) => {
  const wantsHtml = (req.get("accept") || "").includes("text/html");
  const id = Number(req.params.id);
  const idReservation = req.params.idReservation;

  const deleted = await Reservation.findOneAndDelete({ _id: idReservation, catwayNumber: id });
  if (!deleted) {
    return wantsHtml ? res.redirect(`/catways/${id}/reservations`) : res.status(404).json({ error: "Introuvable." });
  }

  return wantsHtml ? res.redirect(`/catways/${id}/reservations`) : res.status(204).send();
};
