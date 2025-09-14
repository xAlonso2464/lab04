const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("home", { title: "Inicio" });
});

router.get("/about", (req, res) => {
  res.render("about", { title: "Acerca de" });
});

module.exports = router; 