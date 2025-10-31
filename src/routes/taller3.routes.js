const express = require("express");
const { desglosarString, twoSum, conversionRomana, descomposicion } = require("../lib/taller3");

const router = express.Router();

// POST /taller3/desglosar-string  { texto: string, tipo: "vocales"|"consonantes" }
router.post("/desglosar-string", (req, res) => {
  const { texto, tipo } = req.body;
  if (typeof texto !== "string" || !["vocales","consonantes"].includes(tipo)) {
    return res.status(400).json({ error: "texto:string, tipo:'vocales'|'consonantes'" });
  }
  return res.json({ cantidad: desglosarString(texto, tipo) });
});

// POST /taller3/two-sum  { nums: number[], target: number }
router.post("/two-sum", (req, res) => {
  const { nums, target } = req.body;
  if (!Array.isArray(nums) || typeof target !== "number") {
    return res.status(400).json({ error: "nums: number[], target: number" });
  }
  return res.json({ indices: twoSum(nums, target) });
});

// GET /taller3/romano/:str
router.get("/romano/:str", (req, res) => {
  const { str } = req.params;
  return res.json({ valor: conversionRomana(String(str).toUpperCase()) });
});

// POST /taller3/descomposicion  { entrada: string }  (formato "objetivo,part1,part2,...")
router.post("/descomposicion", (req, res) => {
  const { entrada } = req.body;
  if (typeof entrada !== "string") return res.status(400).json({ error: "entrada debe ser string" });
  return res.json({ partes: descomposicion(entrada) });
});

module.exports = router;