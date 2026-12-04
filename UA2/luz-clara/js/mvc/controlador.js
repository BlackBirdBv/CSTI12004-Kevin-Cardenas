//controlador.js - CONTRALADOR: recibe la accion y coordina

class ControladorReservas {
  constructor(modelo, vista) {  
    //resibe los objetos.
    this.modelo = modelo;       //guarda las dos partes en una propiedad
    this.vista = vista;
  }
  reservar(cliente, servicio, precio){
    const nueva = new Reserva(cliente, servicio, precio);
    // no logico invierte el boleano
    if (!this.modelo.agregar(nueva)) {  
      // borrar aviso anterior
      this.vista.error(`Precio invalido para ${cliente}`);
    }
  }

  actualizar() {
    //usa las dos partes. toma los datos del modelo y se los entrega a la vista
    this.vista.mostrar(this.modelo.lista);
    this.vista.mostrarIngresos(this.modelo.ingresos());
  }

  // NUEVO S15 Guardar: el vector del modelo, con texto JSON
  // metodo guardar 
  guardar() {
    // strinify para convertir el vector de objetos a texto
    const texto = JSON.stringify(this.modelo.lista);
    // guardar en localaaStroage la clave y su texto
    localStorage.setItem("luzclara.reservar", texto);
    // cuantas claves se guardaron
    console.log(`Guardadas: ${this.modelo.lista.length} reservas`);
  }

  // las nuevas guardadas remplazan a las de inicio
  // nuevo metodo
  cargar() {
    const texto = localStorage.getItem("luzclara.reservas");
    // validar por si no hay nada
    if (texto === null) return false; //nada todavia
    //tener objetos 
    const datos = JSON.parse(texto);
    // vaciar el modelo para no duplicar datos
    this.modelo.lista = []; //vacia el modelo
    datos.forEach((r) => this.reservar(r.cliente, r.servicio, r.precio));
    return true;
  }
}


