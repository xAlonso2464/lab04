let pokedex = [];
let seqId = 1;

const index = (req, res) => {
  res.render("pokedex/index", { title: "Pokédex", pokedex });
};

const create = (req, res) => {
  const { number, name, type1, type2, region, hp } = req.body;
  if (!number || !name || !type1 || !region || !hp) {
    return res.redirect("/pokedex");
  }
  pokedex.push({
    id: seqId++,
    number: String(number).trim(),
    name: String(name).trim(),
    type1: String(type1).trim(),
    type2: String(type2 || "").trim(),
    region: String(region).trim(),
    hp: Number(hp),
  });
  res.redirect("/pokedex");
};

const remove = (req, res) => {
  const id = Number(req.params.id);
  pokedex = pokedex.filter((p) => p.id !== id);
  res.redirect("/pokedex");
};

const reset = (req, res) => {
  pokedex = [];
  seqId = 1;
  res.redirect("/pokedex");
};

module.exports = { index, create, remove, reset };
