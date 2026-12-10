function generarReporteColadaMorada(
    cantidadInicial,
    porcentajeAprovechado
) {
    const cantidadAprovechada =
        cantidadInicial * (porcentajeAprovechado / 100);

    const cantidadRestante =
        cantidadInicial - cantidadAprovechada;

    return {
        cantidadInicial,
        porcentajeAprovechado,
        cantidadAprovechada,
        cantidadRestante
    };
}

module.exports = { generarReporteColadaMorada };
