// frontend/src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';// Importamos el enrutador de React Router para manejar la navegación entre páginas sin recargar la página completa. También importamos nuestras páginas y componentes de diseño.
import Header from './components/Header';// Componente de encabezado que se muestra en todas las páginas
import Sidebar from './components/Sidebar';// Componente de menú lateral que se muestra en todas las páginas

// Importamos todas nuestras páginas, porque app.js es el punto de entrada donde se definen las rutas para cada una de ellas. Cada página se renderizará dentro del componente Layout, que incluye el Header, el Sidebar y el Footer.
import Home from './pages/Home';
import Viajes from './pages/Viajes';
import NuevoViaje from './pages/NuevoViaje';
import EditarViaje from './pages/EditarViaje';
import DetalleViaje from './pages/DetalleViaje';
import Login from './pages/Login';

function App() {// Componente principal de la aplicación. Aquí se configura el enrutamiento para todas las páginas utilizando React Router. El Header y el Sidebar se muestran en todas las páginas, mientras que el contenido específico de cada página se renderiza dentro del main dependiendo de la ruta actual.
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        
        <div style={{ display: 'flex', flex: 1 }}>
          <Sidebar />
          
          <main style={{ padding: '20px', flex: 1, background: '#f9f9f9' }}>
            <Routes>
              {/* Aquí están registradas todas nuestras rutas */}
              <Route path="/" element={<Home />} />
              <Route path="/viajes" element={<Viajes />} />
              <Route path="/nuevo-viaje" element={<NuevoViaje />} />
              <Route path="/editar-viaje/:id" element={<EditarViaje />} />
              <Route path="/viaje/:id" element={<DetalleViaje />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;