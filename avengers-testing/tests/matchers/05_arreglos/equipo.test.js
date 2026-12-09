const { obtenerHeroesDisponibles } = require(
    '../../../src/matchers/05_arreglos/equipo'
);

describe('Prueba Obtener Heroes Disponibles', () => {

    test('Incluye Thor entre los héroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia: 90, ocupado: false },
            { nombre: 'Hulk', energia: 80, ocupado: true },
            { nombre: 'Iron Man', energia: 70, ocupado: false },
        ];

        const resultado = obtenerHeroesDisponibles(heroes);
        expect(resultado).toContain('Thor');
    });
    test('Determinar Tamaño del arreglo', () => {
        const heroes = [
            { nombre: 'Thor', energia: 90, ocupado: false },
            { nombre: 'Hulk', energia: 80, ocupado: true },
            { nombre: 'Iron Man', energia: 70, ocupado: false },
        ];

        const resultado = obtenerObjetosHeroesDisponibles(heroes);

        /* resultado = [
            { nombre: 'Thor', energia: 90, ocupado: false },
            { nombre: 'Iron Man', energia: 70, ocupado: false },
        ] */

        console.log(resultado);

        expect(resultado).toContainEqual(
            { nombre: 'Thor', energia: 90, ocupado: false }
        );
});
});