const express = require("express");
const router = express.Router();
const pokedexController = require("../controllers/pokedexController");

// Listado + formulario
router.get("/", pokedexController.index);

// Crear en memoria
router.post("/", pokedexController.create);

// Opcionales
router.post("/delete/:id", pokedexController.remove);
router.post("/reset", pokedexController.reset);

module.exports = router; // 🔴 IMPORTANTE
