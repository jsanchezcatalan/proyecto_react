// frontend/src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

// Importamos todas nuestras páginas
import Home from './pages/Home';
import Viajes from './pages/Viajes';
import NuevoViaje from './pages/NuevoViaje';
import EditarViaje from './pages/EditarViaje';
import DetalleViaje from './pages/DetalleViaje';
import Login from './pages/Login';

function App() {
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