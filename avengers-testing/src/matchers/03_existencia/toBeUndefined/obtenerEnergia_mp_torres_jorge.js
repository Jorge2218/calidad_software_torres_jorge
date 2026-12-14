function obtenerCantidad(
    productos, nombre) {

        const producto = productos.find(producto=>producto.nombre===nombre)

        return producto?.cantidad;
    }

module.exports={obtenerCantidad};
