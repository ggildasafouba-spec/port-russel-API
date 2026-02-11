/**
 * @file app.js
 * @description Express + MongoDB + JWT(cookie) + EJS + Swagger.
 */
require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const usersRoutes = require("./routes/users.routes");
const catwaysRoutes = require("./routes/catways.routes");
const reservationsRoutes = require("./routes/reservations.routes");



const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");


const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// mini method override via query ?_method=PUT|DELETE (utile pour formulaires HTML)
app.use((req, res, next) => {
  if (req.method === "POST" && req.query && req.query._method) {
    req.method = String(req.query._method).toUpperCase();
  }
  next();
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(authRoutes);
app.use(usersRoutes);
app.use(catwaysRoutes);
app.use(reservationsRoutes);

// Route "/" exigée : page d'accueil (présentation + login + lien doc)
app.get("/", (req, res) => {
  res.render("login", { error: null });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
