/* =====================================================
  TAREA 2: Lógica de programación y control de flujo

   Simulador de registro y acceso a Crowna. Se ejecuta al
   hacer clic en "Inicia sesión" o en "Prueba gratis".

   CASO 1 · Registro: pide cada dato y repite la pregunta hasta que sea válido                       
   CASO 2 · Plan: asigna el plan según las licencias    
   CASO 3 · Login: 3 intentos para ingresar; si acierta,avisa que el CRM estará disponible pronto;si no, bloquea la cuenta           

   En cualquier ventana, "Cancelar" cierra el simulador (return).
===================================================== */

const DIAS_PRUEBA = 7;
const MAX_INTENTOS = 3;

function iniciarCrowna() {

  /* -----------------------------------------------------
     CASO 1 · REGISTRO
  ----------------------------------------------------- */
  const nombre = prompt("¡Bienvenido a Crowna!\n7 días de prueba según tu plan. Te daremos tus credenciales al instante.\n\nNombre (una sola palabra):");
  if (nombre === null) { return; }

  const apellidoPaterno = prompt("Apellido paterno:");
  if (apellidoPaterno === null) { return; }

  // Tipo de documento: 1 = DNI, 2 = Carné de extranjería
  let tipoTexto = prompt("Tipo de documento (escribe el número):\n1. DNI\n2. Carné de extranjería");
  if (tipoTexto === null) { return; }
  let tipoDocumento = parseInt(tipoTexto);

  while (tipoDocumento !== 1 && tipoDocumento !== 2) {
    tipoTexto = prompt("Escribe 1 para DNI o 2 para carné de extranjería:");
    if (tipoTexto === null) { return; }
    tipoDocumento = parseInt(tipoTexto);
  }

  // Nombre y cantidad exacta de dígitos según el tipo: DNI = 8, CE = 9
  let nombreDocumento;
  let largoDocumento;

  switch (tipoDocumento) {
    case 1:
      nombreDocumento = "DNI";
      largoDocumento = 8;
      break;
    case 2:
      nombreDocumento = "CE";
      largoDocumento = 9;
      break;
  }

  // Número de documento: debe tener exactamente esa cantidad de dígitos
  let documento = prompt("Número de " + nombreDocumento + " (" + largoDocumento + " dígitos):");
  if (documento === null) { return; }

  while (documento.length !== largoDocumento) {
    documento = prompt("El " + nombreDocumento + " debe tener exactamente " + largoDocumento + " dígitos.\nEscríbelo de nuevo:");
    if (documento === null) { return; }
  }

  // Licencias: número de 1 en adelante (parseInt convierte el texto a número)
  let licenciasTexto = prompt("¿Cuántas licencias (usuarios) necesita tu equipo?");
  if (licenciasTexto === null) { return; }
  let licencias = parseInt(licenciasTexto);

  while (isNaN(licencias) || licencias < 1) {
    licenciasTexto = prompt("Escribe un número de licencias válido (1 o más):");
    if (licenciasTexto === null) { return; }
    licencias = parseInt(licenciasTexto);
  }

  const mesesTexto = prompt("¿Cuántos meses piensas contratar después de la prueba?");
  if (mesesTexto === null) { return; }
  const meses = parseInt(mesesTexto);


  /* -----------------------------------------------------
     CASO 2 · PLAN SEGÚN LAS LICENCIAS
  ----------------------------------------------------- */
  let plan;

  if (licencias <= 3) {
    plan = "Esencial (S/ 149 al mes)";
  } else if (licencias <= 10) {
    plan = "Profesional (S/ 349 al mes)";
  } else if (licencias <= 35) {
    plan = "Empresa (S/ 699 al mes)";
  } else {
    alert("Para más de 35 licencias necesitas el plan Corporativo, que se cotiza a medida.\nEntra a la página de Contacto para hablar con nuestro equipo de ventas.");
    console.log("Plan Corporativo: el cliente debe contactar a ventas.");
    return;
  }

  const usuario = nombre;
  const clave = "crowna" + licencias;

  // Resumen del registro 
  const resumen =
     "Resumen de tu registro, " + nombre + " " + apellidoPaterno + "\n" +
    "Documento: " + nombreDocumento + " " + documento + "\n" +
    "Licencias: " + licencias + " → plan " + plan + "\n" +
    "Prueba gratis: " + DIAS_PRUEBA + " días · Contrato: " + meses + " mes(es)\n\n" +
    "🎉 ¡Cuenta creada!\n" +
    "Tu usuario: " + usuario + "\n" +
    "Tu contraseña: " + clave;

  alert(resumen);
  console.log(resumen);

  /* -----------------------------------------------------
     CASO 3 · LOGIN
  ----------------------------------------------------- */
  let intentos = 0;
  let acceso = false;

  while (intentos < MAX_INTENTOS && !acceso) {
    const usuarioIngresado = prompt("Ingresa a Crowna\nUsuario:");
    if (usuarioIngresado === null) { return; }

    const claveIngresada = prompt("Contraseña:");
    if (claveIngresada === null) { return; }

    if (usuarioIngresado === usuario && claveIngresada === clave) {
      acceso = true;
      console.log("Acceso concedido: " + usuario);
    } else {
      intentos++;
      console.log("Credenciales incorrectas. Intentos restantes: " + (MAX_INTENTOS - intentos));
      alert("Credenciales incorrectas. Intentos restantes: " + (MAX_INTENTOS - intentos));
    }
  }

  // Resultado del login

  if (!acceso) {
    alert("Cuenta bloqueada por demasiados intentos.");
    console.log("Cuenta bloqueada por demasiados intentos");
  } else {
    alert("¡Bienvenido a Crowna, " + nombre + "!\n\nCrowna estará disponible pronto.\nTu cuenta ya quedó registrada con tu plan " + plan + ".");
    console.log("Crowna en construcción: disponible pronto");
  }
}
