const { calcularEnergiaHorno } = require('../src/energia_mp_torres_jorge');

test('calcularEnergiaHorno', () => {
  const resultado = calcularEnergiaHorno(100, 5, 10);
  expect(resultado).toBe(50);
});

test('calcula la energia del horno para una hornada normal', () => {
  const resultado = calcularEnergiaHorno(100, 3, 15);
  expect(resultado).toBe(55);
});

test('calcula la energia del horno para una hornada pequena', () => {
  const resultado = calcularEnergiaHorno(80, 2, 10);
  expect(resultado).toBe(60);
});
