const { autorizarCapitanAmerica } = 
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorización de misión para Capitán América', () => {

    test('Capitán América puede ser autorizado para la misión', () => {
        const energia = 60;
        const escudo = 40;
        
        const resultado = autorizarCapitanAmerica(
            energia, escudo);
            expect(resultado).toBeFalsy();
    });
});