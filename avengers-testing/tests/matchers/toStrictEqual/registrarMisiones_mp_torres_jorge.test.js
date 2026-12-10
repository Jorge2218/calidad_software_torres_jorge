const { registrarPedido } = require('../../../src/matchers/toStrictEqual/registrarMisiones_mp_torres_jorge');

describe('Registro de pedidos de guaguas de pan', () => {

    test('Registra un pedido para Twin Ovens con los datos proporcionados', () => {
        const nombre = 'Guagua de pan de Finados';
        const dificultad = 5;
        const descripcion = 'Pedido de temporada con colada morada';

        const resultado = registrarPedido(
            nombre, dificultad, descripcion
        );

        expect(resultado).toStrictEqual({
            nombre: "Guagua de pan de Finados",
            dificultad: 5,
            descripcion: "Pedido de temporada con colada morada",
            preparado: false,
            precio: 500
        });
    });

});
