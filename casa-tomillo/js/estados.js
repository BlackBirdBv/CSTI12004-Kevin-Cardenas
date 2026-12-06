const selectTaller = document.getElementById('taller');
const radioAvanzada = document.getElementById('avanzada');
const fieldsetNivel = document.querySelector('fieldset.grupo-opciones');
const inputPersonas = document.getElementById('personas');
const radiosNivel = document.querySelectorAll('input[name="nivel"]');

const textosNivel = {
  ninguna: 'sin experiencia',
  basica: 'cocino en casa',
  avanzada: 'formación previa'
};

// Crear el prrafo .resumen-cupo y agregarlo al grupo de radios
const resumen = document.createElement('p');
resumen.className = 'resumen-cupo';
fieldsetNivel?.appendChild(resumen);

function revisarNivel() {
  if (!selectTaller || !radioAvanzada) return;

  const esCocina = selectTaller.value === 'cocina';
  radioAvanzada.disabled = esCocina;

  if (esCocina) {
    radioAvanzada.checked = false;
  }
}

// 2) Función nivelElegido con un for sobre los radios
function nivelElegido() {
  for (let i = 0; i < radiosNivel.length; i++) {
    if (radiosNivel[i].checked) {
      return textosNivel[radiosNivel[i].value] || radiosNivel[i].value;
    }
  }
  return '';
}

// 3) Función actualizarResumen con selectedOptions[0].textContent y Number(campo.value)
function actualizarResumen() {
  if (!resumen) return;

  if (!selectTaller || !selectTaller.value) {
    resumen.textContent = 'Elija un taller para ver el resumen.';
    return;
  }

  const tallerNombre = selectTaller.selectedOptions[0].textContent.trim();
  const cupos = Number(inputPersonas?.value) || 1;
  const textoCupos = cupos === 1 ? '1 cupo' : `${cupos} cupos`;
  const nivelTexto = nivelElegido();

  resumen.textContent = nivelTexto
    ? `${tallerNombre} · ${textoCupos} · ${nivelTexto}`
    : `${tallerNombre} · ${textoCupos}`;
}

function actualizarTodo() {
  revisarNivel();
  actualizarResumen();
}

// 4) Conectar al change del select, al input de cupos y al change de cada radio (y al cargar)
document.addEventListener('DOMContentLoaded', () => {
  actualizarTodo();

  selectTaller?.addEventListener('change', actualizarTodo);
  inputPersonas?.addEventListener('input', actualizarResumen);

  for (let i = 0; i < radiosNivel.length; i++) {
    radiosNivel[i].addEventListener('change', actualizarResumen);
  }
});