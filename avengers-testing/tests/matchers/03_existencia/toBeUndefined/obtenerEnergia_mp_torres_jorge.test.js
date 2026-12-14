const { obtenerCantidad } =
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia_mp_torres_jorge');
describe('Prueba de busqueda de producto', () => {

    test('Buscar producto inexistente y obtener cantidad undefined', () => {
        const productos = [{nombre:"Guagua de pan", codigo:"X35", cantidad:80},
            {nombre:"Colada morada", codigo:"Z54", cantidad:70},
            {nombre:"Pan de difuntos", codigo:"X75", cantidad:80}
        ];
        const nombreProducto = 'Rosca de Finados';

        const resultado = obtenerCantidad(
            productos, nombreProducto);
        expect(resultado).toBeUndefined();
    });

    test('Buscar producto sin cantidad y obtener undefined', () => {
        const productos = [{nombre:"Guagua de pan", codigo:"X35", cantidad:80},
            {nombre:"Colada morada", codigo:"Z54"},
            {nombre:"Pan de difuntos", codigo:"X75", cantidad:80}
        ];
        const nombreProducto = 'Colada morada';

        const resultado = obtenerCantidad(
            productos, nombreProducto);
        expect(resultado).toBeUndefined();
    });
});
