const {
    calcularCalorHorno,
    calcularProduccionHornada,
    procesarLecturaHorno
} =
    require('../../../src/matchers/04_numericos/calcularPoderMjolnir_mp_torres_jorge');
describe('Prueba de calor del horno', () => {

    test('Prueba mayor que', () => {
        const resultado = calcularCalorHorno(100,4,true)

        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);

    });

    test('Prueba menor que', () => {
        const resultado = calcularCalorHorno(100,4,true)

        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqual(1000);

    });

});

describe('Produccion de la hornada', () => {
    test('Resultado cercano', () => {
        const resultado = calcularProduccionHornada(
            0.1, 0.2, 0.3
        );

        expect(resultado).toBeCloseTo(0.6, 5);
    });
});

describe('Procesar lectura del horno', () => {

    test('Recibir numero', () => {
        const resultado = procesarLecturaHorno(
            "20.5"
        );

        expect(resultado).toBe(20.5);
    });

    test('Recibir NaN', () => {
        const resultado = procesarLecturaHorno(
            "ERROR_SENSOR"
        );

        expect(resultado).toBeNaN();
    });

});
