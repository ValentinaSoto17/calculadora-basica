// Clase Operacion: atributos privados con GET y SET que validan los datos
export class Operacion {
  #id; #numero1; #numero2; #operador; #fecha;

  constructor(id, numero1, operador, numero2) {
    this.#id = id;
    this.numero1 = numero1;     // usa el SET
    this.operador = operador;
    this.numero2 = numero2;
    this.#fecha = new Date();
  }

  static #validarNumero(valor) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      throw new Error('Los valores deben ser números válidos');
    }
    return valor;
  }

  get id() { return this.#id; }
  get numero1() { return this.#numero1; }
  get numero2() { return this.#numero2; }
  get operador() { return this.#operador; }
  get fecha() { return this.#fecha; }

  set numero1(valor) { this.#numero1 = Operacion.#validarNumero(valor); }
  set numero2(valor) { this.#numero2 = Operacion.#validarNumero(valor); }
  set operador(valor) {
    const permitidos = ['+', '-', '*', '/']; // Array
    if (!permitidos.includes(valor)) throw new Error('Operador no permitido');
    this.#operador = valor;
  }

  // GET calculado: el resultado siempre sale de los datos actuales
  get resultado() {
    const a = this.#numero1;
    const b = this.#numero2;
    if (this.#operador === '/' && b === 0) throw new Error('No se puede dividir entre cero');
    const operaciones = { '+': a + b, '-': a - b, '*': a * b, '/': a / b };
    const r = operaciones[this.#operador];
    if (!Number.isFinite(r)) throw new Error('El resultado está fuera de rango');
    return Number(r.toPrecision(12)); // evita 0.1 + 0.2 = 0.30000000000000004
  }

  // Los campos privados no se convierten solos a JSON
  toJSON() {
    return {
      id: this.id, numero1: this.numero1, operador: this.operador,
      numero2: this.numero2, resultado: this.resultado, fecha: this.fecha
    };
  }
}
