function findMax(numeros){
  if (!Array.isArray(numeros) || numeros.length === 0) throw new Error("Provee un arreglo no vacío");
  let max = numeros[0];
  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > max) max = numeros[i];
  }
  return max;
}

function includes(lista, numero){
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === numero) return true;
  }
  return false;
}

function sum(lista){
  let total = 0;
  for (let i = 0; i < lista.length; i++) total += lista[i];
  return total;
}

function missingNumbers(lista){
  if (lista.length <= 1) return [];
  let min = lista[0], max = lista[0];
  for (let i = 1; i < lista.length; i++) {
    if (lista[i] < min) min = lista[i];
    if (lista[i] > max) max = lista[i];
  }
  const faltantes = [];
  for (let num = min; num <= max; num++) {
    let encontrado = false;
    for (let j = 0; j < lista.length; j++) {
      if (lista[j] === num) { encontrado = true; break; }
    }
    if (!encontrado) faltantes.push(num);
  }
  return faltantes;
}

module.exports = { findMax, includes, sum, missingNumbers };