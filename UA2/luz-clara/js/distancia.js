// distancia.js - ¿A que distancia estoy del estudio? contacto.html
// creamos un boton y un parrafo
const zonaUbicacion = document.getElementById("ubicacion");
// boton nuevo
const botonDistancia = document.createElement("button");
botonDistancia.type = "button";
botonDistancia.className = "boton";
botonDistancia.textContent = "¿A que distancia estoy del estudio?";
const textoDistancia = document.createElement("p");
textoDistancia.className = "estimado";
// para que aparesca en la pagina 
zonaUbicacion.append(botonDistancia, textoDistancia);
//la ubicacion del estudio para calcular distancia
let estudio = null; //{ lat, lng } del JSON
fetch("data/servicios.json")
.then((respuesta) => respuesta.json())
.then((datos) => {estudio = datos.ubicacion;});

//distancia aproximada en km
function kmEntre(a, b){
  const dLat = (a.lat - b.lat) * 111;
  const dLng = (a.lng - b.lng) * 111;
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

// al hacer click para preguntar solo cuando se pide
botonDistancia.addEventListener("click", () => {
  textoDistancia.textContent = "Buscando su ubicacion...";
  // pedir ubicacion
  navigator.geolocation.getCurrentPosition(
    // funcion de exito, recibe la posicion.coords
    (position) => {
      const aqui = { 
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      }
      // calculo
      const km = kmEntre(aqui, estudio).toFixed(1);
      textoDistancia.textContent = `Esta a unos ${km} km del estudio.`;
    },
    // funcion de error
    (problema) => {
      textoDistancia.textContent = "No pudimos ubicarte. Revise el permiso o sin señal.";
      console.log(`Error de ubicacion: ${problema.mensaje}`);
    }
  );
});