# Calculadora Básica

Aplicación web con Node.js y Express. Las operaciones se calculan en el servidor.

## Cómo ejecutarla
Requiere Node.js 18 o superior.

    npm install
    npm start

Abrir http://localhost:3000. Pruebas: `npm test`.

## Temas del cuatrimestre

| Tema | Dónde está |
|---|---|
| Node.js | `server.js`, `app.js` (Express) |
| Arrays y vectores | `src/datos/operadores.js`, `teclas` en `public/js/app.js` |
| Clases con GET y SET | `src/clases/Operacion.js`, `src/clases/Historial.js` |
| Vector de clases | `#operaciones` en `Historial.js` |
| Import / Export | Todos los módulos de `src/` y `public/js/` |
| Fetch | `public/js/servicios.js` (operadores y cálculo) |
| Axios | `public/js/servicios.js` (historial) |
| Eventos | `public/js/app.js` (click y keydown) |
| Respuestas del servidor | `src/rutas/api.js` (JSON y códigos 200, 201, 400, 404) |

## API

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/operadores` | Lista de operaciones |
| POST | `/api/calcular` | Calcula `{ numero1, operador, numero2 }` |
| GET | `/api/historial` | Últimas 20 operaciones |
| DELETE | `/api/historial/:id` | Elimina una |
| DELETE | `/api/historial` | Vacía el historial |

El historial se guarda en memoria: se borra al reiniciar el servidor y es común a todos los visitantes.
