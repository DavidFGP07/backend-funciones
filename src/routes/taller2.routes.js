const express = require("express");
const { findMax, includes, sum, missingNumbers } = require("../lib/taller2");

const router = express.Router();

// POST /taller2/find-max   { numeros: number[] }
router.post("/find-max", (req, res) => {
  try {
    const { numeros } = req.body;
    if (!Array.isArray(numeros)) return res.status(400).json({ error: "numeros debe ser array" });
    return res.json({ max: findMax(numeros) });
  } catch (e) { return res.status(400).json({ error: e.message }); }
});

// POST /taller2/includes   { lista: number[], numero: number }
router.post("/includes", (req, res) => {
  const { lista, numero } = req.body;
  if (!Array.isArray(lista) || typeof numero !== "number") {
    return res.status(400).json({ error: "lista: number[], numero: number" });
  }
  return res.json({ incluye: includes(lista, numero) });
});

// POST /taller2/sum   { lista: number[] }
router.post("/sum", (req, res) => {
  const { lista } = req.body;
  if (!Array.isArray(lista)) return res.status(400).json({ error: "lista debe ser array" });
  return res.json({ suma: sum(lista) });
});

// POST /taller2/missing-numbers   { lista: number[] }
router.post("/missing-numbers", (req, res) => {
  const { lista } = req.body;
  if (!Array.isArray(lista)) return res.status(400).json({ error: "lista debe ser array" });
  return res.json({ faltantes: missingNumbers(lista) });
});

module.exports = router;