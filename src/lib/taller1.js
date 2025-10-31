function convertidorTemp(temp){
  return temp * (9/5) + 32;
}

function resolvedor(a, b, c, op){
  const disc = (b*b) - (4*a*c);
  if (a === 0) throw new Error("a no puede ser 0");
  if (disc < 0) throw new Error("La ecuación no tiene raíces reales");
  const sqrt = Math.sqrt(disc);
  if (op === 1) return (-b + sqrt) / (2*a);
  if (op === 2) return (-b - sqrt) / (2*a);
  throw new Error("op debe ser 1 o 2");
}

function mejorParidad (number) {
  return (number % 2) === 0 ? "Es par" : "No es par";
}

// (Mantengo peorparidad como ejemplo, pero es mejor no usarlo)
function peorparidad (number){
  if (number % 2 === 0) return "Es par";
  return "No es par";
}

module.exports = { convertidorTemp, resolvedor, mejorParidad, peorparidad };