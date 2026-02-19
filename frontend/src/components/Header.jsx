// frontend/src/components/Header.jsx
import React from 'react';

function Header() {
  // Leemos si hay un usuario guardado
  const usuarioLocal = localStorage.getItem('usuario');
  const usuario = usuarioLocal ? JSON.parse(usuarioLocal) : null;

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/'; // Recargamos y vamos al inicio
  };

  return (// Componente de encabezado que muestra el nombre del sitio y el estado de autenticación del usuario
    <header style={{ background: '#0056b3', color: 'white', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>✈️ Agencia ViajesFull</h1>
      <nav>
        {usuario ? (
          <span style={{ fontSize: '0.9rem' }}>
            👤 Hola, <strong>{usuario.nombre}</strong> | 
            <button onClick={cerrarSesion} style={{ marginLeft: '10px', background: 'transparent', color: 'white', border: '1px solid white', cursor: 'pointer' }}>Salir</button>
          </span>
        ) : (
          <span style={{ fontSize: '0.9rem' }}>Invitado</span>
        )}
      </nav>
    </header>
  );
}

export default Header;