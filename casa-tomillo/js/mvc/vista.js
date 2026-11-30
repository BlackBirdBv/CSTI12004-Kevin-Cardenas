//Ejercicio 3 (tarea para la S10) · Miniaplicación MVC de inscripciones
class VistaGrupo{
  mostrar(grupo){
    // recibe el parrafo
    const estadoGrupo = document.getElementById("estado-grupo");
    //coloca el estado del grupo
    estadoGrupo.textContent = `${grupo.taller} · ${grupo.ocupados()} de 8`;

    //revibe la lista
    const ul = document.getElementById("lista-grupo");
    //lo vacia
    ul.innerHTML = ""; 
    //recorre el grupo crea un campo e inserta los nombres en la lista
    grupo.forEach((x) => {
      const listaIndice = document.createElement("li");
      listaIndice.textContent = `${x.nombre}: ${x.personas}`;
      ul.append(listaIndice);
    });
  }
  error(texto){
    const avisoGrupo = document.getElementById("aviso-grupo");
    avisoGrupo.textContent = texto;
    console.error(texto);
  } 
}