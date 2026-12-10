const { costoTotalHarina } = require('../src/costoTotalCombustible_mp_torres_jorge');

test('costoTotalHarina', () => {
  const resultado = costoTotalHarina(2, 5, 2);
  expect(resultado).toBe(30);
});

test('costo total de harina', () => {
  const resultado = costoTotalHarina(2, 5, 1);
  expect(resultado).toBe(20);
});

test('costo de harina para guaguas de pan', () => {
  const resultado = costoTotalHarina(1, 5, 2);
  expect(resultado).toBe(15);
});
