const { recargarGasHorno } = require('../src/recargarEnergia_mp_torres_jorge');

test('recargarGasHorno', () => {
  const resultado = recargarGasHorno(85, 5);
  expect(resultado).toBe(90);
});

test('calcula el gas del horno para una hornada normal', () => {
  const resultado = recargarGasHorno(90, 10);
  expect(resultado).toBe(100);
});

test('recarga el gas del horno', () => {
  const resultado = recargarGasHorno(75, 25);
  expect(resultado).toBe(100);
});
