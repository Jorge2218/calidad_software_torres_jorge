function recargarGasHorno(
    gasActual,
    recarga) {

    const gasTotal =
        gasActual + recarga;

    return gasTotal;
}

module.exports = { recargarGasHorno };
