//Ejercicio 3 (tarea para la S10) · Miniaplicación MVC de inscripciones
class VistaGrupo{
  mostrar(grupo){
    console.log(`${grupo.taller} · ${grupo.ocupados()} de 8`);
    grupo.lista.forEach((x) => {
      console.log(`-${x.nombre}: ${x.personas}`);
    });
  }
  error(texto){
    console.error(texto);
  } 
}