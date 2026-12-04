import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import axios from 'axios';
import { app } from '../app.js';

let servidor, http;
before(async () => {
  servidor = app.listen(0);
  await new Promise((r) => servidor.once('listening', r));
  http = axios.create({ baseURL: `http://127.0.0.1:${servidor.address().port}/api`, validateStatus: () => true, proxy: false });
});
after(() => servidor.close());

const calcular = (numero1, operador, numero2) => http.post('/calcular', { numero1, operador, numero2 });

test('las cuatro operaciones y decimales', async () => {
  for (const [a, op, b, r] of [[2,'+',3,5],[2,'-',3,-1],[4,'*',2.5,10],[9,'/',2,4.5],[0.1,'+',0.2,0.3]]) {
    assert.equal((await calcular(a, op, b)).data.datos.resultado, r);
  }
});

test('errores responden 400', async () => {
  for (const [a, op, b] of [[1,'/',0],['1','+',2],[1,'^',2]]) {
    assert.equal((await calcular(a, op, b)).status, 400);
  }
});

test('historial: eliminar y vaciar', async () => {
  const { datos } = (await http.get('/historial')).data;
  assert.equal(datos.length, 5);
  assert.equal((await http.delete(`/historial/${datos[0].id}`)).status, 200);
  assert.equal((await http.delete('/historial/999')).status, 404);
  await http.delete('/historial');
  assert.equal((await http.get('/historial')).data.total, 0);
});
