function generarFichaArmadura(modelo, energia) {
    return {modelo,
        energia,
        sistemas: {
            vuelo: energia>=30,
            defensa: defensa>= 20,
            ataque: energia>=40
        },
        estado:energia>=50 ? 'OPERATIVA':'RECARGA'
    };
}


module.exports = {
    generarFichaArmadura
};