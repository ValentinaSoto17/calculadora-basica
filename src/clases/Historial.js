import { Operacion } from './Operacion.js';

// Clase Historial: administra un VECTOR DE CLASES, son los objetos de operacion
export class Historial {
  #operaciones = [];
  #siguienteId = 1;
  #limite;

  constructor(limite = 20) { this.limite = limite; }

  get limite() { return this.#limite; }
  set limite(valor) {
    if (!Number.isInteger(valor) || valor < 1) throw new Error('Límite no válido');
    this.#limite = valor;
  }

  get operaciones() { return [...this.#operaciones]; } // copia del vector
  get total() { return this.#operaciones.length; }

  agregar(numero1, operador, numero2) {
    const operacion = new Operacion(this.#siguienteId, numero1, operador, numero2);
    operacion.resultado; // si falla (ej. división entre cero) no se guarda
    this.#siguienteId++;
    this.#operaciones.unshift(operacion);
    if (this.total > this.limite) this.#operaciones.pop();
    return operacion;
  }

  eliminar(id) {
    const indice = this.#operaciones.findIndex((op) => op.id === id);
    if (indice === -1) return false;
    this.#operaciones.splice(indice, 1);
    return true;
  }

  vaciar() { this.#operaciones = []; }
}
