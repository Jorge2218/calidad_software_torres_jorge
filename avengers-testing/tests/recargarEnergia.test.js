const { recargarEnergia } = require('../src/recargarEnergia');

test('recargarEnergia', () => {
  const resultado = recargarEnergia(85, 5);
  expect(resultado).toBe(90);
});

test('calcula la energia de una mision normal', () => {
  const resultado = recargarEnergia(90, 10 );
  expect(resultado).toBe(100);
});

test('recarga la energia', () => {
  const resultado = recargarEnergia(75, 25);
  expect(resultado).toBe(100);
});