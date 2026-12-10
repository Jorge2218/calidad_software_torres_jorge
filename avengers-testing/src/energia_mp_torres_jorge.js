function calcularEnergiaHorno(
  energiaInicial,
  cantidadHorneadas,
  consumoPorHorneada
) {
  const energiaConsumida = cantidadHorneadas * consumoPorHorneada;
  const energiaRestante = energiaInicial - energiaConsumida;
  return energiaRestante;
}

module.exports = { calcularEnergiaHorno };
