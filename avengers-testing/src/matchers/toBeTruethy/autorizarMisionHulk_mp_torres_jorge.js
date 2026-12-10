function autorizarHornada(
    energia, seguridad, hornoDanado
) {
    return energia >= 50 &&
        seguridad >= 50
        && !hornoDanado;
}

module.exports = { autorizarHornada };
