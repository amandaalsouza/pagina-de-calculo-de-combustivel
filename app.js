function calcularConsumo(param1, param2, param3) {
    let km = document.getElementById(param1).value;
    let valor = document.getElementById(param2).value;
    let total = km * valor;
    document.getElementById(param3).innerHTML = total;
}
