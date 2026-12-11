// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 12000;          // Garantía extendida
const CANTIDAD_DESCUENTO = 2;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 5;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    // precio del item × cantidad
    return this.item.precio * this.cantidad; 
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    const extra = this.extra ? PRECIO_EXTRA : 0;
    return this.subtotal() - this.descuento() + extra;
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    const dia = new Date(this.fecha).toLocaleDateString("es-CR");
    return `${this.cliente} · ${this.cantidad} x ${this.item.nombre}` + ` · ¢${this.total().toLocaleString("es-CR")} · ${dia}`; //corregido
  }
}
