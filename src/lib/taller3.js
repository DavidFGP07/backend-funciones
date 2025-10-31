function desglosarString(texto, tipo) {
  const str = String(texto || "").toLowerCase();
  const vocales = "aeiou";
  let contador = 0;

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (/[a-z]/.test(char)) {
      if (tipo === "vocales" && vocales.includes(char)) contador++;
      else if (tipo === "consonantes" && !vocales.includes(char)) contador++;
    }
  }
  return contador;
}

function twoSum(nums, target) {
  const mapa = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complemento = target - nums[i];
    if (mapa.has(complemento)) return [mapa.get(complemento), i];
    mapa.set(nums[i], i);
  }
  return [];
}

function conversionRomana(romano) {
  const valores = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };
  let total = 0;
  for (let i = 0; i < romano.length; i++) {
    const actual = valores[romano[i]];
    const siguiente = valores[romano[i + 1]];
    if (siguiente && actual < siguiente) total -= actual;
    else total += actual;
  }
  return total;
}

function descomposicion(entrada) {
  const palabras = entrada.split(",");
  const objetivo = palabras[0];
  const diccionario = palabras.slice(1);
  for (let i = 0; i < diccionario.length; i++) {
    for (let j = 0; j < diccionario.length; j++) {
      if (i !== j) {
        const combinacion = diccionario[i] + diccionario[j];
        if (combinacion === objetivo) {
          return [diccionario[i], diccionario[j]];
        }
      }
    }
  }
  return [];
}

module.exports = { desglosarString, twoSum, conversionRomana, descomposicion };
