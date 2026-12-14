const { generarCodigoPedido, transferirHarina} =
    require('../../../src/matchers/07_string/codigos_mp_torres_jorge');

describe('Prueba de codigo de pedido', () => {
    test('El codigo comienza con TWIN', () => {
        const resultado = generarCodigoPedido('alta', 25);
        console.log(resultado)
        expect(resultado).toMatch(/^TWIN/);
    });
});

describe('Transferencia de harina', () => {
    test('Transfiere harina correctamente', () => {
        const resultado = transferirHarina(80, 40, 20);
        console.log(resultado)
        expect(resultado).toEqual({
            harinaOrigen: 60,
            harinaDestino: 60
        });
    });
    test('Rechaza una transferencia de cero unidades', () => {
        expect(()=> {
            transferirHarina(20,40,-30)
        }).toThrow('La cantidad debe ser mayor a cero')
    });
    test('Rechaza una transferencia de harina insuficiente', () => {
        expect(()=> {
            transferirHarina(20,40,30)
        }).toThrow('Harina insuficiente')
    });
    test('Impide superar la capacidad maxima', () => {
        expect(()=> {
            transferirHarina(80,90,20)
        }).toThrow('Capacidad maxima del almacen superada')
    });
    test('Comprueba el tipo de excepcion', () => {
        expect(()=> {
            transferirHarina(80,90,20)
        }).toThrow(Error)
    });
});
