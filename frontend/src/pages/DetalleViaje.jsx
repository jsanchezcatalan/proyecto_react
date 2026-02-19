// frontend/src/pages/DetalleViaje.jsx
import React, { useState, useEffect } from 'react';// Página de detalles de un viaje específico. Muestra información detallada sobre un viaje seleccionado, incluyendo su destino, descripción, duración y precio. También incluye un botón para reservar el viaje (aunque la funcionalidad de reserva aún no está implementada).
import { useParams, useNavigate } from 'react-router-dom';// Importamos useParams para obtener el ID del viaje desde la URL y useNavigate para poder redirigir al usuario si ocurre un error al cargar los detalles del viaje.
import { obtenerViajePorId } from '../services/viajesService';// Importamos la función que hace la llamada a la API para obtener los detalles de un viaje específico por su ID

function DetalleViaje() {
  const { id } = useParams(); // Sacamos el ID de la URL
  const navigate = useNavigate();
  const [viaje, setViaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDetalles = async () => {
      try {
        const datos = await obtenerViajePorId(id);
        setViaje(datos);
        setCargando(false);
      } catch (error) {
        alert('Error al cargar los detalles del viaje');
        navigate('/viajes');
      }
    };
    cargarDetalles();
  }, [id, navigate]);

  if (cargando) return <p>⏳ Preparando el itinerario...</p>;
  if (!viaje) return <p>Viaje no encontrado.</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      
      <button onClick={() => navigate('/viajes')} style={{ marginBottom: '20px', background: '#6c757d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
        ⬅️ Volver a viajes
      </button>

      <h2>{viaje.destino} 🌍</h2>
      
      {/* Si hay imagen, la mostramos */}
      {viaje.imagen_url && (
        <img src={viaje.imagen_url} alt={viaje.destino} style={{ width: '100%', borderRadius: '8px', maxHeight: '350px', objectFit: 'cover' }} />
      )}
      
      <p style={{ fontSize: '1.2rem', marginTop: '20px', lineHeight: '1.6' }}>{viaje.descripcion}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f4f4f4', padding: '15px', borderRadius: '8px', marginTop: '20px' }}>
        <span style={{ fontSize: '1.2rem' }}><strong>⏱️ Duración:</strong> {viaje.dias} días</span>
        <span style={{ fontSize: '1.2rem', color: '#28a745' }}><strong>💰 Precio:</strong> {viaje.precio} €</span>
      </div>

      <button onClick={() => alert('¡Funcionalidad de reserva próximamente!')} style={{ width: '100%', padding: '15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.1rem', marginTop: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
        Reservar ahora
      </button>
    </div>
  );
}

export default DetalleViaje;