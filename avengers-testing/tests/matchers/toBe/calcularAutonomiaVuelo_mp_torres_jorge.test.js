const { calcularAutonomiaHorno } =
    require('../../../src/matchers/toBe/calcularAutonomiaVuelo_mp_torres_jorge');

describe('Autonomia del horno Twin Ovens', () => {

    test('Calcula los minutos de funcionamiento', () => {
        const gas = 100;
        const consumo = 5;
        const resultado = calcularAutonomiaHorno(gas, consumo);
        expect(resultado).toBe(17);
    });

    test('Calcula los minutos de funcionamiento con reserva', () => {
        const resultado = calcularAutonomiaHorno(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calcula los minutos de funcionamiento con reserva baja', () => {
        const resultado = calcularAutonomiaHorno(20, 5);
        expect(resultado).toBe(1);
    });

});
