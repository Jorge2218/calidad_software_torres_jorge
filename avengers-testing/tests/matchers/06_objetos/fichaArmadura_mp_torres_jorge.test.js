const { generarFichaHorno } = require(
    '../../../src/matchers/06_objetos/fichaArmadura_mp_torres_jorge'
);

describe('Prueba de ficha del horno', () => {

    test('Contiene la propiedad producto', () => {
        const resultado = generarFichaHorno('Horno Twin Ovens', 90);

        console.log(resultado);

        expect(Object.keys(resultado)).toContain('producto');
    });

});

test('Comprueba los sistemas por valores de las propiedades', () => {
    const resultado = generarFichaHorno('Horno Twin Ovens', 90);

    console.log(resultado);

    expect(resultado).toMatchObject({
        estado: 'OPERATIVA',
        sistemas: {
            calor: true
        }
    });
});
