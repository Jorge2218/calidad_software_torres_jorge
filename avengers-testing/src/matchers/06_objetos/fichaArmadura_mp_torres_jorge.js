function generarFichaHorno(producto, temperatura) {
    return {producto,
        temperatura,
        sistemas: {
            calor: temperatura>=30,
            seguridad: temperatura>= 20,
            coccion: temperatura>=40
        },
        estado:temperatura>=50 ? 'OPERATIVA':'RECARGA'
    };
}


module.exports = {
    generarFichaHorno
};
