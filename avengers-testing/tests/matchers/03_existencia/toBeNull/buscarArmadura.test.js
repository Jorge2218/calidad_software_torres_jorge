const { buscarArmadura } = 
    require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura');
describe('Prueba de buscar armadura', () => {

    test('Buscar amadura que devulva null', () => {
        const armadurasAEvaluar = [{nombre:"Ironman", modelo:"X35", energia:80},
            {nombre:"Thor", modelo:"Z54", energia:70},
            {nombre:"LokY", modelo:"X75", energia:80}
        ];
        const modeloABuscar = 'X77';
        
        const resultado = buscarArmadura(
            armadurasAEvaluar, modeloABuscar);
            expect(resultado).toBeNull();
    });
});