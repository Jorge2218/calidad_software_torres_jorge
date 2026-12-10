const { autorizarHornada } =
    require('../../../src/matchers/toBeTruethy/autorizarMisionHulk_mp_torres_jorge');

describe('Autorizacion de una hornada de Finados', () => {

    test('Autoriza la hornada si hay energia y seguridad suficientes', () => {
        const energia = 60;
        const seguridad = 60;
        const hornoDanado = false;

        const resultado = autorizarHornada(
            energia, seguridad, hornoDanado
        );

        expect(resultado).toBeTruthy();
    });

});
