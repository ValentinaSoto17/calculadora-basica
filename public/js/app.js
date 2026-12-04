import * as servicios from './servicios.js';
import { etiquetas, formatear } from './formato.js';

const $ = (id) => document.getElementById(id);

// Estado de la calculadora
let actual = '0';
let anterior = null;
let operador = null;
let nuevoNumero = false; // el próximo dígito reemplaza al visor
let ocupado = false;     // esperando respuesta del servidor

function pintar() { // actualiza la pantalla y manca visualmente que operador se selecciono
  $('visor').textContent = actual; 
  $('expresion').textContent = operador ? `${anterior} ${etiquetas[operador]}` : ' ';
  document.querySelectorAll('.operador').forEach((b) =>
    b.classList.toggle('activo', b.dataset.operador === operador && nuevoNumero));
}

function escribir(digito) {
  if (nuevoNumero) { actual = '0'; nuevoNumero = false; }
  if (digito === '.' && actual.includes('.')) return;
  if (actual.replace(/\D/g, '').length >= 12 && digito !== '.') return;
  actual = actual === '0' && digito !== '.' ? digito : actual + digito;
}

function limpiar() {
  actual = '0'; anterior = null; operador = null; nuevoNumero = false;
}

const acciones = {
  limpiar,
  borrar() {
    if (nuevoNumero) return;
    actual = actual.slice(0, -1);
    if (actual === '' || actual === '-') actual = '0';
  },
  signo() {
    if (actual !== '0') actual = actual.startsWith('-') ? actual.slice(1) : `-${actual}`;
    nuevoNumero = false;
  }
};

// Pide el resultado al servidor
async function resolver() {
  if (!operador) return true;
  try {
    const op = await servicios.calcular(Number(anterior), operador, Number(actual));
    actual = String(op.resultado);
    anterior = null; operador = null; nuevoNumero = true;
    await cargarHistorial();
    $('expresion').textContent = formatear(op);
    $('visor').textContent = actual;
    return true;
  } catch (error) {
    limpiar();
    pintar();
    $('mensaje').textContent = error.message;
    return false;
  }
}

// Punto único de entrada para clics y teclado
async function pulsar({ digito, nuevoOperador, accion, igual }) {
  if (ocupado) return;
  ocupado = true;
  $('mensaje').textContent = '';
  if (digito !== undefined) escribir(digito);
  else if (accion) acciones[accion]();
  else if (nuevoOperador) {
    // Encadena: 2 + 3 × ... resuelve primero 2 + 3
    const listo = operador && !nuevoNumero ? await resolver() : true;
    if (listo) { anterior = actual; operador = nuevoOperador; nuevoNumero = true; }
  } else if (igual && operador) {
    await resolver();
    ocupado = false;
    return; // se conserva la expresión completa en pantalla
  } else {
    ocupado = false;
    return;
  }
  pintar();
  ocupado = false;
}

function crearBoton(texto, clase, datos) {
  const boton = document.createElement('button');
  boton.textContent = texto;
  boton.className = clase;
  Object.assign(boton.dataset, datos);
  return boton;
}

async function crearTeclado() {
  const teclas = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.']; // Array
  teclas.forEach((t) =>
    $('numeros').append(crearBoton(t, t === '0' ? 'cero' : '', { digito: t })));

  const lista = await servicios.obtenerOperadores();
  lista.forEach((o) => {
    const boton = crearBoton(o.etiqueta, 'operador', { operador: o.simbolo });
    boton.title = o.nombre;
    $('operadores').append(boton);
  });
  $('operadores').append(crearBoton('=', 'igual', { igual: '1' }));
}

async function cargarHistorial() {
  const operaciones = await servicios.obtenerHistorial();
  $('total').textContent = operaciones.length;
  $('vacio').hidden = operaciones.length > 0;
  $('lista').replaceChildren(...operaciones.map((op) => {
    const li = document.createElement('li');
    const usar = crearBoton(formatear(op), 'usar', { usar: op.resultado });
    usar.title = 'Usar este resultado';
    const borrar = crearBoton('✕', 'borrar', { eliminar: op.id });
    borrar.setAttribute('aria-label', 'Eliminar operación');
    li.append(usar, borrar);
    return li;
  }));
}

const avisar = () => { $('mensaje').textContent = 'No se pudo conectar con el servidor'; };

// ===== EVENTOS =====
document.querySelector('.teclado').addEventListener('click', (e) => {
  const boton = e.target.closest('.historial, header');
  if (!boton) return;
  const { digito, operador: nuevoOperador, accion, igual } = boton.dataset;
  pulsar({ digito, nuevoOperador, accion, igual });
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  // Enter sobre un botón del historial conserva su comportamiento normal
  if (e.key === 'Enter' && e.target.closest('.historial')) return;
  const tecla = e.key === ',' ? '.' : e.key;
  let pedido = null;
  if (/^[0-9.]$/.test(tecla)) pedido = { digito: tecla };
  else if (['+', '-', '*', '/'].includes(tecla)) pedido = { nuevoOperador: tecla };
  else if (tecla === 'Enter' || tecla === '=') pedido = { igual: true };
  else if (tecla === 'Backspace') pedido = { accion: 'borrar' };
  else if (tecla === 'Escape') pedido = { accion: 'limpiar' };
  if (!pedido) return;
  e.preventDefault();
  pulsar(pedido);
});

$('lista').addEventListener('click', async (e) => {
  const boton = e.target.closest('button');
  if (!boton) return;
  if (boton.dataset.eliminar) {
    try {
      await servicios.eliminarOperacion(boton.dataset.eliminar);
      await cargarHistorial();
    } catch { avisar(); }
  } else {
    actual = boton.dataset.usar;
    nuevoNumero = false;
    pintar();
  }
});

$('vaciar').addEventListener('click', async () => {
  try {
    await servicios.vaciarHistorial();
    await cargarHistorial();
  } catch { avisar(); }
});

crearTeclado().then(cargarHistorial).catch(avisar);

// ===== MODO CLARO-OSCURO =====
document.documentElement.dataset.tema = localStorage.getItem('tema') ?? 'oscuro';
$('tema').addEventListener('click', () => {
  const nuevo = document.documentElement.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  document.documentElement.dataset.tema = nuevo;
  localStorage.setItem('tema', nuevo);
});