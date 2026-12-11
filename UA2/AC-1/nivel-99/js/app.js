// app.js - Nivel 99 (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");

// ---------- Datos
const CLAVE_REGISTROS = "nivel-99.registros";
const CLAVE_UBICACION = "nivel-99.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "consola": return "Consolas"; … default: … }
  switch (categoria) {
    case "consola":
      return "Consolas";
    
    case "juego":
      return "Juego";

    case "accesorio":
      return "Accesorio";
  
    default:
      return "Otra"
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  const elegidos = catalogo.filter((x) => 
  filtro.value === "todos" || x.categoria === filtro.value);
  // b) destacado = catalogo.find(…) con x.destacado
  const destacado = catalogo.find((x) => x.destacado);
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = "";
  //    crear un <li> con: nombre · categoría · precio
  for (const x of elegidos) {
    const li = document.createElement("li");
    li.textContent = `${x.nombre} . ${nombreCategoria(x.categoria)}` + ` . ${colones(x.precio)}`;
    //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
    if (!x.disponible) {
      li.classList.add("agotado");
      li.textContent += "(agotado)";
    }
    //    si es el destacado: classList.add("destacado") y prepend;
    if (x === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li);
    } else {
      // si no, append
      listaCatalogo.append(li);
    }
  }
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  const disponibles = elegidos.filter((x) => x.disponible);
  const suma = disponibles.reduce((s, x) => s + x.precio, 0);
  const promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;
  // e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)} `; //corregido
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)
  catalogo.filter((x)  => x.disponible).forEach((x) => {
    const option = document.createElement("option");
    option.value = x.codigo;
    option.textContent = `${x.nombre} (${colones(x.precio)})`;
    selItem.append(option);
  });
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  const item = catalogo.find((x) => x.codigo === selItem.value);
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  return new Registro(cliente.value.trim(), item, cantidad.value, extra.checked);
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreOk = cliente.value.trim().length >= 3; 
  const cantidadOk = Number(cantidad.value) >= 1;
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  cliente.classList.toggle("error", cliente.value.length > 0 && !nombreOk); //corregido
  // enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && selItem.value !== "");
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  if (cantidadOk && selItem.value !== "") {
    estimado.textContent = `Total estimado: ${colones(registroDelFormulario().total())}`;
  }
}

// Pista: addEventListener "input" en cliente y cantidad;
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
// "change" en item, extra y filtro
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);


// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  registros.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r.resumen();
    listaRegistros.append(li);
  });
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const cargar = localStorage.getItem(CLAVE_REGISTROS);
  if (cargar === null) return;
  registros = JSON.parse(cargar).map((r) => 
    new Registro(r.cliente, r.item, r.cantidad, r.extra, r.fecha));
  console.log(`Registros recuperados: ${registros.length}`);
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nuevo = registroDelFormulario();
  registros.push(nuevo);
  guardarRegistros();
  mostrarRegistros();
  console.log(`Registrado: ${nuevo.resumen()}`);
  formulario.reset();
  revisarFormulario();
});

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
  textoUbicacion.textContent = `Ubicación guardada: ${u.lat}, ${u.lng}` + ` ·  ${new Date(u.fecha).toLocaleString("es-CR")}` //corregido
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
document.getElementById("ubicar").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no tiene geolocalizacion.";
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const u = {
        lat: Number(position.coords.latitude.toFixed(4)),
        lng: Number(position.coords.longitude.toFixed(4)),
        fecha: new Date().toISOString(),
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(u));
      mostrarUbicacion(u);
    },
    (problema) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${problema.message}`;
    }
  );
});

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada != null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada));
}
// b) cargarRegistros() y mostrarRegistros()
cargarRegistros();
mostrarRegistros();
// c) fetch("data/productos.json") → respuesta.json() →
//    catalogo = datos.productos;
fetch("data/productos.json")
.then((respuesta) => respuesta.json())
.then((datos) => {
  catalogo = datos.productos;
  console.log(`${datos.negocio}: ${catalogo.length} servicios`);
  //    mostrarCatalogo(); llenarSelect(); revisarFormulario();
  mostrarCatalogo(); 
  llenarSelect(); 
  revisarFormulario();
});

