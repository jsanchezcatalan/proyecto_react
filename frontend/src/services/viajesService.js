// frontend/src/services/viajesService.js
const API_URL = 'http://localhost:3001/api/viajes';

export const obtenerViajes = async () => {
  const respuesta = await fetch(API_URL);
  if (!respuesta.ok) throw new Error('Error al obtener los viajes');
  return await respuesta.json();
};

// NUEVA FUNCIÓN PARA ENVIAR EL POST
export const crearViaje = async (datosViaje) => {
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
export const borrarViaje = async (id) => {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  
  if (!respuesta.ok) throw new Error('Error al borrar el viaje');
  return await respuesta.json();
};
export const obtenerViajePorId = async (id) => {
  const respuesta = await fetch(`${API_URL}/${id}`);
  if (!respuesta.ok) throw new Error('Error al cargar los datos del viaje');
  return await respuesta.json();
};

export const actualizarViaje = async (id, datosViaje) => {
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