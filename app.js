// app.js (versión correcta)
const express = require("express");
const path = require("path");

const app = express();

// Motor de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Estáticos + body parser
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Rutas
const mainRoutes = require("./routes/mainRoutes");       // exporta un Router
const pokedexRoutes = require("./routes/pokedexRoutes"); // exporta un Router

app.use("/", mainRoutes);
app.use("/pokedex", pokedexRoutes);

// 404
app.use((req, res) => {
  res.status(404).render("notFound", { url: req.originalUrl });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
