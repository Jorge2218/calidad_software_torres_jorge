const { generarReporteColadaMorada } = require('../../../src/matchers/toEqual/generarReporteEscudo_mp_torres_jorge');

describe('Generacion del reporte de colada morada', () => {

    test('Calcula las cantidades aprovechadas y restantes', () => {
        const cantidadInicial = 100;
        const porcentajeAprovechado = 50;

        const resultado = generarReporteColadaMorada(
            cantidadInicial,
            porcentajeAprovechado
        );

        expect(resultado).toEqual({
            cantidadInicial,
            porcentajeAprovechado,
            cantidadAprovechada: 50,
            cantidadRestante: 50
        });
    });

});
