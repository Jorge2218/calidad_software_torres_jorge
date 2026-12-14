function calcularCalorHorno(
    calorBase,
    cantidadLeña,
    hayFinados
) {
    let calor = calorBase + cantidadLeña * 25;

    if (hayFinados) {
        calor *= 1.5;
    }

    return calor;
}

function calcularProduccionHornada(
    cantidadHarina,
    cantidadMasa,
    cantidadRelleno
) {
    return cantidadHarina +
        cantidadMasa +
        cantidadRelleno;
}

function procesarLecturaHorno(lectura){
    return Number(lectura);
}

module.exports = {
    calcularCalorHorno,
    calcularProduccionHornada,
    procesarLecturaHorno
};
