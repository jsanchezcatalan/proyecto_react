// frontend/src/components/Layout.jsx
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';

function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      {/* Contenedor central con el menú lateral y el contenido de la página */}
      <div style={{ display: 'flex', flex: 1 }}>
        <Sidebar />
        
        {/* Aquí es donde se inyectará Home o Viajes dependiendo de la URL */}
        <main style={{ flex: 1, padding: '20px' }}>
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Layout;