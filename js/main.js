/* =====================================================
     Simulador de acceso a Crowna
   - TAREA 1 (Pre-entrega 1): registro con prueba gratis
   Se ejecuta al hacer clic en el botón "Inicia sesión"
===================================================== */

// Datos fijos del simulador
const DIAS_PRUEBA = 7;

function iniciarCrowna() {

  // 1) SOLICITAR DATOS: estos datos son texto
  const nombre = prompt("¡Bienvenido a Crowna!\n7 días de prueba según tu plan. Te daremos tus credenciales al instante.\n\nNombre (una sola palabra):");
  const apellidoPaterno = prompt("Apellido paterno:");
  const documento = prompt("Documento de identidad:\nDNI (8 dígitos) o carné de extranjería (9 dígitos)");

  // 2) PROCESAR: estos dos datos son números, por eso se convierten con parseInt
  let licencias = parseInt(prompt("¿Cuántas licencias (usuarios) necesita tu equipo?"));
  let meses = parseInt(prompt("¿Cuántos meses piensas contratar después de la prueba?"));

  // Operación aritmética: días totales con Crowna (prueba + meses contratados)
  const diasTotales = DIAS_PRUEBA + meses * 30;

  // 3) COMUNICAR RESULTADOS: se concatenan los datos y resultados
  const resumen =
    "Resumen de tu registro, " + nombre + " " + apellidoPaterno + "\n" +
    "Documento: " + documento + "\n" +
    "Licencias: " + licencias + "\n" +
    "Prueba gratis: " + DIAS_PRUEBA + " días · Contrato: " + meses + " mes(es)\n" +
    "Tendrás Crowna durante " + diasTotales + " días en total.";

  alert(resumen);
  console.log(resumen);

}
