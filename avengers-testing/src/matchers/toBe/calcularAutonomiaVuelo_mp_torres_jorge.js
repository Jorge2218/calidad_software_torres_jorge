function calcularAutonomiaHorno(gasDisponible, consumoPorMinuto) {
    const reserva = 15;
    if(gasDisponible <= reserva){
        return 0;
    }
    const gasUtilizable = gasDisponible - reserva;
    return Math.floor(gasUtilizable/consumoPorMinuto);
}
module.exports = {calcularAutonomiaHorno}
