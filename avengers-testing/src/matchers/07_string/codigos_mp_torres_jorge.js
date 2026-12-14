function generarCodigoPedido(
    nivel, numeroPedido){
        const numero = String(numeroPedido).padStart(4, '0')
        return `TWIN-${nivel.toUpperCase()}-${numero}`;
}

function transferirHarina(
    harinaOrigen,
    harinaDestino,
    cantidad
){
    if (cantidad<=0){
        throw new Error ('La cantidad debe ser mayor a cero')
    }
    if (cantidad>harinaOrigen){
        throw new Error ('Harina insuficiente')
    }
    if (harinaDestino + cantidad>100){
        throw new Error ('Capacidad maxima del almacen superada')
    }
    return {
        harinaOrigen: harinaOrigen - cantidad,
        harinaDestino: harinaDestino + cantidad
    }
}

module.exports = {generarCodigoPedido, transferirHarina};
