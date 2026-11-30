//acceso al body
const cuerpo = document.body;
//muestra la cantidad de hijos
console.log(`Hijos de <body>: ${cuerpo.children.length}`);
//muestra los hijos de body
for (const hijo of cuerpo.children) {
  console.log(`Hijo de <body>: ${hijo.tagName}`);
}
//accede a <ul>
const lista = document.querySelector("ul"); 
//muestra la cantidad de hijos
console.log(`Talleres en la lista <ul>: ${lista.children.length}`);
//muestra el contenido del primer hijo
console.log(`Primer taller: ${lista.firstElementChild.textContent}`);
//muestra el padre
console.log(`Padre de <ul>: ${lista.parentElement.tagName}`);

