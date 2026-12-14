function obtenerProductosDisponibles(productos) {
    return productos.filter(producto =>
        producto.cantidad >= 50 && !producto.enHorno
    ).map(producto=>producto.nombre);
}

function obtenerObjetosProductosDisponibles(productos){
    return productos.filter(producto=> producto.cantidad>=50 && !producto.enHorno)
}
module.exports = {
    obtenerProductosDisponibles,
    obtenerObjetosProductosDisponibles
};
