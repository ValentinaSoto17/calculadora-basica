import { app } from './app.js';

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => console.log(`Calculadora en http://localhost:${PUERTO}`));
