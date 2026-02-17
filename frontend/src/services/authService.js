// frontend/src/services/authService.js
const API_URL = 'http://localhost:3001/api/auth';

export const hacerLogin = async (credenciales) => {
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