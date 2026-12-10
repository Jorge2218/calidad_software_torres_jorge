const { calcularEdadMasa } = require('../src/edad_mp_torres_jorge');

test('calcularEdadMasa', () => {
  const resultado = calcularEdadMasa(2024, 2026);
  expect(resultado).toBe(2);
});
