import { Router } from 'express';
import { Historial } from '../clases/Historial.js';
import { operadores } from '../datos/operadores.js';

export const api = Router();
const historial = new Historial(20);

api.get('/operadores', (req, res) => { // devuleve el vector de operadores
  res.json({ ok: true, datos: operadores });
});

api.post('/calcular', (req, res) => {
  const { numero1, operador, numero2 } = req.body ?? {};
  try {
    const operacion = historial.agregar(numero1, operador, numero2);
    res.status(201).json({ ok: true, datos: operacion });
  } catch (error) {
    res.status(400).json({ ok: false, mensaje: error.message });
  }
});

api.get('/historial', (req, res) => {
  res.json({ ok: true, total: historial.total, datos: historial.operaciones });
});

api.delete('/historial/:id', (req, res) => {
  if (!historial.eliminar(Number(req.params.id))) {
    return res.status(404).json({ ok: false, mensaje: 'Operación no encontrada' });
  }
  res.json({ ok: true, mensaje: 'Operación eliminada' });
});

api.delete('/historial', (req, res) => {
  historial.vaciar();
  res.json({ ok: true, mensaje: 'Historial vaciado' });
});
