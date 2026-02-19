// frontend/src/services/viajesService.js
const API_URL = 'http://localhost:3001/api/viajes';// URL base para las rutas de viajes en el backend

export const obtenerViajes = async () => {// Función para obtener la lista de viajes. Hace una petición GET al backend y devuelve la respuesta (que es un array de viajes). Si la respuesta no es exitosa, lanza un error.
  const respuesta = await fetch(API_URL);
  if (!respuesta.ok) throw new Error('Error al obtener los viajes');
  return await respuesta.json();
};

// NUEVA FUNCIÓN PARA ENVIAR EL POST
export const crearViaje = async (datosViaje) => {// Función para crear un nuevo viaje. Recibe un objeto con los datos del viaje, hace una petición POST al backend y devuelve la respuesta. Si la respuesta no es exitosa, lanza un error.
  const respuesta = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // Le decimos al backend que enviamos un JSON
    },
    body: JSON.stringify(datosViaje) // Convertimos el objeto de JS a texto JSON
  });
  
  if (!respuesta.ok) throw new Error('Error al crear el viaje');
  return await respuesta.json();
};
export const borrarViaje = async (id) => {// Función para borrar un viaje. Recibe el ID del viaje a borrar, hace una petición DELETE al backend y devuelve la respuesta. Si la respuesta no es exitosa, lanza un error.
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  
  if (!respuesta.ok) throw new Error('Error al borrar el viaje');
  return await respuesta.json();
};
export const obtenerViajePorId = async (id) => {// Función para obtener los detalles de un viaje específico. Recibe el ID del viaje, hace una petición GET al backend y devuelve la respuesta (que es un objeto con los detalles del viaje). Si la respuesta no es exitosa, lanza un error.
  const respuesta = await fetch(`${API_URL}/${id}`);
  if (!respuesta.ok) throw new Error('Error al cargar los datos del viaje');
  return await respuesta.json();
};

export const actualizarViaje = async (id, datosViaje) => {// Función para actualizar un viaje. Recibe el ID del viaje a actualizar y un objeto con los datos actualizados, hace una petición PUT al backend y devuelve la respuesta. Si la respuesta no es exitosa, lanza un error.
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(datosViaje)
  });
  
  if (!respuesta.ok) throw new Error('Error al actualizar el viaje');
  return await respuesta.json();
};