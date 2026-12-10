function registrarPedido(
    nombre, dificultad, descripcion
) {
    return {
        nombre: nombre,
        dificultad: dificultad,
        descripcion: descripcion,
        preparado: false,
        precio: dificultad * 100
    };
}

module.exports = {registrarPedido};
