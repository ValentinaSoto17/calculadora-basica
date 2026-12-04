// Comunicación con el servidor: FETCH y AXIOS
async function leerFetch(respuesta) { // funcion que lee la respuesta que viene del servidor convirtiendola en JSON a un objeto de javascript  
  const cuerpo = await respuesta.json(); //
  if (!respuesta.ok) throw new Error(cuerpo.mensaje); //la respuesta esta bien
  return cuerpo.datos; // devuelve los datos 
}

// --- FETCH ---
export const obtenerOperadores = () => fetch('/api/operadores').then(leerFetch); // busca los operadores en el servidor, hace el pedido con fetch y pasaba a la funcion leerFetch

export const calcular = (numero1, operador, numero2) => // calcula la cuenta 
  fetch('/api/calcular', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numero1, operador, numero2 })
  }).then(leerFetch);

// --- AXIOS (cargado en index.html) ---
export const obtenerHistorial = async () => (await axios.get('/api/historial')).data.datos;
export const eliminarOperacion = (id) => axios.delete(`/api/historial/${id}`);
export const vaciarHistorial = () => axios.delete('/api/historial');
