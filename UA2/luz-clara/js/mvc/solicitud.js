//solicitud  - El formulario crea reservas (final de contacto.html)
//El <form> que esta dentro de <section id="solicitud">
const formulario = document.querySelector("#solicitud form");
//la lista tipo sesion selet id="tipo"
const tipoSesion = document.getElementById("tipo");
//OBJETO: que funciona como tabla de preios
const precioTipo = { retrato: 45000, producto: 30000 , evento: 120000 };
//crea un texto de ayuda
const ayudaTipo = document.createElement("small");
//le coloca una clase para que se visualice igual a las ayudas del formulario
ayudaTipo.ClassName = "campo-ayuda";
//agregar al selector padre
tipoSesion.parentElement.append(ayudaTipo);
//callback 
tipoSesion.addEventListener("chance", () => {
  const precio1 = precioTipo(tipoSesion.value);
  if (precio1 === undefined) {
    ayudaTipo.textContent = ""; //sin el precio se borra la ayuda
    return;
  }
  ayudaTipo.textContent = `Desde ¢${precio1.toLocalreString("es-CR")}`;
});

//PARTE B . "Submit" se pulsa enviar solicitud
formulario.addEventListener("submit", (evento) => {
  //cancelar el envio normal
  evento.preventDefault();
  const cliente1 = document.getElementById("nombre").value.trim();
  //el value de la opcion elegida
  const tipo = tipoSesion.value;
  const servicio = tipoSesion.selectedOptions[0].textContent;
  //registra la reserva reservas.reserva llama al controlador y crea la reserva y se la pasa a modelo
  reservas.reservar(cliente1, servicio, precioTipo[tipo]);
  //redibuja la lista. el contorlador le entrega al modelo y el modelo a la  vista
  reservas.actualizar();
  reservas.guardar();
  formulario.reset(); //limpia el formulario para la proxima solicitud
  //borrar la ayuda de precio 
  ayudaTipo.textContent = "";
});

// PARTE C: (S15) Al cargar la pagina recupere las recargar guardadas 
// guarda lo de cotrolador en localStorage 
if (reservas.cargar()) {
  reservas.actualizar();  //la vista muestra las guardadas
  console.log("Reservas recuperadas de localeStorage");
}