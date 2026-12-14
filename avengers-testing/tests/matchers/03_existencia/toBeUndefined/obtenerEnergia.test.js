const { obtenerEnergia } = 
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia');
describe('Prueba de buscar heroe', () => {

    test('Buscar y mostrar energia undefinded', () => {
        const heroes = [{nombre:"Ironman", modelo:"X35", energia:80},
            {nombre:"Thor", modelo:"Z54", energia:70},
            {nombre:"LokY", modelo:"X75", energia:80}
        ];
        const nombreHeroe = 'Thanos';
        
        const resultado = obtenerEnergia(
            heroes, nombreHeroe);
        expect(resultado).toBeUndefined();
    });

    test('Buscar y mostrar energia undefinded', () => {
        const heroes = [{nombre:"Ironman", modelo:"X35", energia:80},
            {nombre:"Thor", modelo:"Z54", energia:70},
            {nombre:"LokY", modelo:"X75", energia:80}
        ];
        const nombreHeroe = 'Ironman';
        
        const resultado = obtenerEnergia(
            heroes, nombreHeroe);
        expect(resultado).toBeUndefined();
    });
});