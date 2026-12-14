function buscarProducto(
    productos, codigo) {

        const producto = productos.find(elemento=>elemento.codigo===codigo)

        return producto || null;
    }

module.exports={buscarProducto};
