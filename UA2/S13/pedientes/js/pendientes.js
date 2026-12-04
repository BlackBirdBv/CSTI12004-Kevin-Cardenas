// Ejercicio 3 · Pendientes del día
// selectores
const pendientes = document.querySelectorAll("#pendientes li");
const resumen = document.getElementById("resumen");
//funcion resumen de tareas
function actualizarResumen(){
  const total = pendientes.length
  const hechas = document.querySelectorAll("#pendientes li.hecha").length;
  resumen.textContent = `Hechas: ${hechas} de ${total}`;
}
// tacha cada tarea clickeada
pendientes.forEach((p) => {
  p.addEventListener("click", () => {
    p.classList.toggle("hecha");
    actualizarResumen();
  });
});
// muesta el estado incial del resumen 
actualizarResumen();