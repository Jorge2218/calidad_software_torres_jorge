const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible', () => {
  const resultado = costoTotalCombustible(2, 5, 2);
  expect(resultado).toBe(30);
});

test('costo total', () => {
  const resultado = costoTotalCombustible(2, 5, 1);
  expect(resultado).toBe(20);
});

test('costo combustible', () => {
  const resultado = costoTotalCombustible(1, 5, 2);
  expect(resultado).toBe(15);
});