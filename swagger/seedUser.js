/**
 * @file scripts/seedUser.js
 * @description Création d'un compte démo (livrable: identifiants).
 */
require("dotenv").config();
const bcrypt = require("bcrypt");
const connectDB = require("../config/db");
const User = require("../models/User");

(async () => {
  await connectDB();

  const email = "demo@port-russell.fr";
  const password = "demo1234";

  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Compte démo déjà présent:", email);
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ username: "demo", email, password: hashed });

  console.log("Compte démo créé:");
  console.log("email:", email);
  console.log("password:", password);
  process.exit(0);
})();
