// frontend/src/pages/Viajes.jsx
import React from 'react';
import { useViajes } from '../hooks/useViajes';
import { borrarViaje } from '../services/viajesService';
import { useNavigate } from 'react-router-dom';

function Viajes() {
  // Inicializamos el navegador para poder cambiar de ruta
  const navigate = useNavigate();
  const usuarioLocal = localStorage.getItem('usuario');
  const estaLogueado = usuarioLocal !== null;

  // Extraemos también setViajes del hook
  const { viajes, setViajes, cargando, error } = useViajes();

  // Función que se ejecuta al hacer clic en el botón de borrar
  const handleBorrar = async (id) => {
    // Pedimos confirmación para no borrar por accidente
    if (window.confirm('¿Estás seguro de que quieres borrar este viaje?')) {
      try {
        await borrarViaje(id); // Llamamos al backend
        // Actualizamos el estado de React filtrando el viaje borrado (¡Magia SPA!)
        setViajes(viajes.filter(viaje => viaje.id !== id));
        alert('Viaje borrado correctamente');
      } catch (err) {
        alert('Hubo un error al borrar el viaje');
      }
    }
  };

  if (cargando) return <p>⏳ Cargando nuestros mejores destinos...</p>;
  if (error) return <p style={{ color: 'red' }}>❌ {error}</p>;

  return (
    <div>
      <h2>Nuestros Viajes Disponibles</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {viajes.map((viaje) => (
          <div key={viaje.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '250px' }}>
            <h3>{viaje.destino}</h3>
            <p>{viaje.descripcion}</p>
            <p><strong>Días:</strong> {viaje.dias}</p>
            <p><strong>Precio:</strong> {viaje.precio} €</p>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              
              {/* BOTÓN DE VER DETALLES (Visible para todos) */}
              <button 
                onClick={() => navigate(`/viaje/${viaje.id}`)} 
                style={{ background: '#0056b3', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', flex: 1 }}
              >
                👁️ Detalles
              </button>

              {/* SOLO SE MUESTRAN SI ERES ADMIN */}
              {estaLogueado && (
                <>
                  <button 
                    onClick={() => navigate(`/editar-viaje/${viaje.id}`)} 
                    style={{ background: '#ffc107', color: 'black', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer', flex: 1 }}
                  >
                    ✏️ Editar
                  </button>

                  <button 
                    onClick={() => handleBorrar(viaje.id)} 
                    style={{ background: '#dc3545', color: 'white', padding: '8px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    🗑️ Borrar
                  </button>
                </>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Viajes;