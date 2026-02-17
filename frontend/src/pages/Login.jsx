// frontend/src/pages/Login.jsx
import React, { useState } from 'react';

function Login() {
  const [credenciales, setCredenciales] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setCredenciales({ ...credenciales, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Importamos la función directamente aquí para evitar dependencias circulares
      const { hacerLogin } = require('../services/authService');
      const respuesta = await hacerLogin(credenciales);
      
      // Guardamos el usuario en la memoria del navegador
      localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
      alert('¡Bienvenido, ' + respuesta.usuario.nombre + '!');
      
      // Redirigimos y recargamos para aplicar el estado de sesión
      window.location.href = '/viajes';
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '0 auto', marginTop: '50px' }}>
      <h2>Iniciar Sesión 🔐</h2>
      {error && <p style={{ color: 'red' }}>❌ {error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" name="email" placeholder="Correo (admin@agencia.com)" 
          value={credenciales.email} onChange={handleChange} required 
          style={{ padding: '10px' }}
        />
        <input 
          type="password" name="password" placeholder="Contraseña (123456)" 
          value={credenciales.password} onChange={handleChange} required 
          style={{ padding: '10px' }}
        />
        <button type="submit" style={{ background: '#0056b3', color: 'white', padding: '10px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;