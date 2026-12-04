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
    method: 'POST', // hace un pedido de tipo POST al servidor
    headers: { 'Content-Type': 'application/json' }, // aviso de datodss en formato JSON
    body: JSON.stringify({ numero1, operador, numero2 }) // convierte los valores del cuerpo en JSON
  }).then(leerFetch); // llega la respuesta que se la pasa a leerFetch para convertirla en JSON y devolver los datos

// --- AXIOS (cargado en index.html) ---
export const obtenerHistorial = async () => (await axios.get('/api/historial')).data.datos; // pide al servidor el historial de operaciones y devuleve los datos del historial
export const eliminarOperacion = (id) => axios.delete(`/api/historial/${id}`); // elimina una operación del historial, usando el id
export const vaciarHistorial = () => axios.delete('/api/historial'); // vacía el historial de operaciones
