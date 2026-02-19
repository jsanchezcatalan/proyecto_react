// frontend/src/services/authService.js
const API_URL = 'http://localhost:3001/api/auth';// URL base para las rutas de autenticación en el backend

export const hacerLogin = async (credenciales) => {// Función para hacer login. Recibe un objeto con email y contraseña, hace una petición POST al backend y devuelve la respuesta (que incluye el usuario si el login es exitoso o un error si falla).
  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(credenciales)
  });
  
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error);
  
  return datos;
};