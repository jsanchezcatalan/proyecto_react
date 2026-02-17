// frontend/src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  const usuarioLocal = localStorage.getItem('usuario');
  const estaLogueado = usuarioLocal !== null;

  return (
    <aside style={{ width: '200px', background: '#f4f4f4', padding: '20px', borderRight: '1px solid #ddd' }}>
      <h3 style={{ marginTop: 0 }}>Menú</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        <li style={{ marginBottom: '15px' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>🏠 Inicio</Link>
        </li>
        <li style={{ marginBottom: '15px' }}>
          <Link to="/viajes" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>🗺️ Ver Viajes</Link>
        </li>
        
        {/* ZONA PRIVADA */}
        {estaLogueado && (
          <li style={{ marginBottom: '15px', borderTop: '1px solid #ccc', paddingTop: '15px' }}>
            <Link to="/nuevo-viaje" style={{ textDecoration: 'none', color: '#28a745', fontWeight: 'bold' }}>➕ Añadir Viaje</Link>
          </li>
        )}

        {/* LOGIN */}
        {!estaLogueado && (
          <li style={{ marginTop: '30px' }}>
            <Link to="/login" style={{ textDecoration: 'none', color: '#0056b3', fontWeight: 'bold' }}>🔐 Iniciar Sesión</Link>
          </li>
        )}
      </ul>
    </aside>
  );
}

export default Sidebar;