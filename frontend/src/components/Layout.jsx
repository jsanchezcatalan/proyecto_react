// frontend/src/components/Layout.jsx
import React from 'react';
import Header from './Header';// Componente de diseño general que incluye el encabezado, el pie de página y un menú lateral. El contenido específico de cada página se inyecta a través de {children}.
import Footer from './Footer';// Importamos el menú lateral
import Sidebar from './Sidebar';//Importamos el menú lateral

function Layout({ children }) {// Componente de diseño general que incluye el encabezado, el pie de página y un menú lateral. El contenido específico de cada página se inyecta a través de {children}.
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