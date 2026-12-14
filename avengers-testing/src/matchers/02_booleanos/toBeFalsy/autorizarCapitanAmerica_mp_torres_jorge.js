function autorizarHornada(
    energia, seguridad) {
        return energia>= 50 && seguridad >= 50;
    }

module.exports={autorizarHornada};
