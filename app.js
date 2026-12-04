import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { api } from './src/rutas/api.js';

const raiz = path.dirname(fileURLToPath(import.meta.url)); // constante raiz
export const app = express();

app.use(express.json());
app.use(express.static(path.join(raiz, 'public')));
app.use('/vendor/axios', express.static(path.join(raiz, 'node_modules/axios/dist')));
app.use('/api', api);

app.use((req, res) => res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' }));
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({ ok: false, mensaje: 'Solicitud no válida' });
});
