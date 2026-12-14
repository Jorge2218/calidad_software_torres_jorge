const { autorizarHornada } =
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica_mp_torres_jorge');
describe('Autorizacion de hornada en Twin Ovens', () => {

    test('La hornada no se autoriza si falta seguridad', () => {
        const energia = 60;
        const seguridad = 40;

        const resultado = autorizarHornada(
            energia, seguridad);
            expect(resultado).toBeFalsy();
    });
});
