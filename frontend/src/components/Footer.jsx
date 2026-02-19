// frontend/src/components/Footer.jsx
import React from 'react';

function Footer() {// Componente de pie de página simple
  return (
    <footer style={{ background: '#333', color: '#ccc', textAlign: 'center', padding: '10px', fontSize: '0.8rem', marginTop: 'auto' }}>
      <p>© {new Date().getFullYear()} - Proyecto Full-Stack - Desarrollo Web en Entorno Cliente</p>
    </footer>
  );
}

export default Footer;