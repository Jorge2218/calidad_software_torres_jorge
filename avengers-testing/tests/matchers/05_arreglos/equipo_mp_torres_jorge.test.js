const {
    obtenerProductosDisponibles,
    obtenerObjetosProductosDisponibles
} = require(
    '../../../src/matchers/05_arreglos/equipo_mp_torres_jorge'
);

describe('Prueba de productos disponibles', () => {

    test('Incluye guagua de pan entre los productos disponibles', () => {
        const productos = [
            { nombre: 'Guagua de pan', cantidad: 90, enHorno: false },
            { nombre: 'Colada morada', cantidad: 80, enHorno: true },
            { nombre: 'Pan de difuntos', cantidad: 70, enHorno: false },
        ];

        const resultado = obtenerProductosDisponibles(productos);
        expect(resultado).toContain('Guagua de pan');
    });
    test('Determinar tamano del arreglo', () => {
        const productos = [
            { nombre: 'Guagua de pan', cantidad: 90, enHorno: false },
            { nombre: 'Colada morada', cantidad: 80, enHorno: true },
            { nombre: 'Pan de difuntos', cantidad: 70, enHorno: false },
        ];

        const resultado = obtenerObjetosProductosDisponibles(productos);

        console.log(resultado);

        expect(resultado).toContainEqual(
            { nombre: 'Guagua de pan', cantidad: 90, enHorno: false }
        );
});
});
