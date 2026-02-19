// frontend/src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';// Componente de menú lateral que muestra enlaces a las diferentes secciones del sitio. Algunos enlaces solo se muestran si el usuario está autenticado (basado en la presencia de un usuario en localStorage).

function Sidebar() {// Componente de menú lateral que muestra enlaces a las diferentes secciones del sitio. Algunos enlaces solo se muestran si el usuario está autenticado (basado en la presencia de un usuario en localStorage).
  const usuarioLocal = localStorage.getItem('usuario');
  const estaLogueado = usuarioLocal !== null;

  return (// El menú lateral se muestra en todas las páginas, pero algunos enlaces solo aparecen si el usuario está logueado. Utilizamos Link de react-router-dom para la navegación sin recargar la página.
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