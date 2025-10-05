import { GASTOS_DB } from "../data/gasto.data.js";
import { GastoCombustible } from "../models/GastoCombustible.model.js";


var gastoAnual = {
  2020: calculoGastoAnual(2020),
  2019: calculoGastoAnual(2019),
  2018: calculoGastoAnual(2018),
  2017: calculoGastoAnual(2017),
  2016: calculoGastoAnual(2016),
  2015: calculoGastoAnual(2015)
};

// La funcion calculoGastoAnual calculará los gastos del año que se le pase por parámetro
function calculoGastoAnual(anio) {
  let gasto = 0;
  for (let linea of GASTOS_DB) {
    let fecha = new Date(linea.date);
    let anioObtenido = fecha.getFullYear()

    if (anioObtenido === anio) {
      gasto += parseFloat(linea.precioViaje)
    }
  }
  return gasto;
}

function almacenarGastos() {
  for (let gasto of GASTOS_DB) {
    localStorage.setItem(gasto.id, JSON.stringify(gasto))
  }
  for (let [anio, gasto] of Object.entries(gastoAnual)) {
    sessionStorage.setItem(anio, gasto)
  }
}

function procesarGasto(jsonNuevoGasto) {
  const objGasto = JSON.parse(jsonNuevoGasto);

  new GastoCombustible(
    objGasto.id,
    objGasto.vehicleType,
    objGasto.date,
    objGasto.kilometers,
    objGasto.precioViaje
  );

  const anioGasto = new Date(objGasto.date).getFullYear();
  const precio = parseFloat(objGasto.precioViaje);

  // Sumamos al valor existente en sessionStorage. Va directamente a la clave anioGasto y actualiza el valor
  const gastoActual = parseFloat(sessionStorage.getItem(anioGasto)) || 0;
  const gastoTotal = gastoActual + precio;
  sessionStorage.setItem(anioGasto, gastoTotal);

  // Actualizamos el HTML para reflejar el cambio. Esto lo hará a partir de cada nuevo dato que se introduzca
  document.getElementById("gasto" + anioGasto).textContent = parseFloat(gastoTotal.toFixed(2)); // gastoTotal.toFixed(2) redondea a 2 decimales
}

function datosAnio(anio) {
  // Recorremos los registro del sessionStorage para obtener los datos almacenados. Este será útil para la primera carga de los datos
  // Los nuevo datos se acrualizarán con la función procesarGasto
  for (let i = 0; i < sessionStorage.length; i++) {
    if (anio === parseInt(sessionStorage.key(i))) {
      return parseFloat(sessionStorage.getItem(anio))
    }
  }
}

export const GastoService = {
  almacenarGastos,
  procesarGasto,
  datosAnio
};