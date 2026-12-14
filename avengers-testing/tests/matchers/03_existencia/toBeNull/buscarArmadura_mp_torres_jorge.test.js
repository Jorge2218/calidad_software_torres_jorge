const { buscarProducto } =
    require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura_mp_torres_jorge');
describe('Prueba de busqueda de producto', () => {

    test('La busqueda de un producto inexistente devuelve null', () => {
        const productosAEvaluar = [{nombre:"Guagua de pan", codigo:"X35", cantidad:80},
            {nombre:"Colada morada", codigo:"Z54", cantidad:70},
            {nombre:"Pan de difuntos", codigo:"X75", cantidad:80}
        ];
        const codigoABuscar = 'X77';

        const resultado = buscarProducto(
            productosAEvaluar, codigoABuscar);
            expect(resultado).toBeNull();
    });
});
