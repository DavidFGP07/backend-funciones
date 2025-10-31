const express = require("express");
const { convertidorTemp, resolvedor, mejorParidad, peorparidad } = require("../lib/taller1");

const router = express.Router();

// POST /taller1/convertir-temperatura  { tempC: number }
router.post("/convertir-temperatura", (req, res) => {
  try {
    const { tempC } = req.body;
    if (typeof tempC !== "number") return res.status(400).json({ error: "tempC debe ser number" });
    return res.json({ fahrenheit: convertidorTemp(tempC) });
  } catch (e) { return res.status(400).json({ error: e.message }); }
});

// GET /taller1/resolvedor?a&b&c&op
router.get("/resolvedor", (req, res) => {
  try {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    const c = Number(req.query.c);
    const op = Number(req.query.op);
    if ([a,b,c,op].some(Number.isNaN)) return res.status(400).json({ error: "Parámetros inválidos" });
    return res.json({ raiz: resolvedor(a,b,c,op) });
  } catch (e) { return res.status(400).json({ error: e.message }); }
});

// GET /taller1/paridad/:n
router.get("/paridad/:n", (req, res) => {
  const n = Number(req.params.n);
  if (Number.isNaN(n)) return res.status(400).json({ error: "n debe ser number" });
  return res.json({ resultado: mejorParidad(n) });
});

// GET /taller1/peorparidad/:n  (solo demostrativo)
router.get("/peorparidad/:n", (req, res) => {
  const n = Number(req.params.n);
  if (Number.isNaN(n)) return res.status(400).json({ error: "n debe ser number" });
  return res.json({ resultado: peorparidad(n) });
});

module.exports = router;