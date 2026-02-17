// frontend/src/pages/EditarViaje.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obtenerViajePorId, actualizarViaje } from '../services/viajesService';

function EditarViaje() {
  const { id } = useParams(); // Sacamos el ID de la URL (ej: /editar-viaje/3)
  const navigate = useNavigate();
  const [formulario, setFormulario] = useState({
    destino: '', descripcion: '', precio: '', dias: '', imagen_url: ''
  });
  const [cargando, setCargando] = useState(true);

  // Al cargar la página, buscamos los datos de ese viaje para rellenar el formulario
  useEffect(() => {
    const cargarViaje = async () => {
      try {
        const datos = await obtenerViajePorId(id);
        setFormulario(datos);
        setCargando(false);
      } catch (error) {
        alert('Error cargando el viaje');
        navigate('/viajes');
      }
    };
    cargarViaje();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await actualizarViaje(id, formulario);
      alert('¡Viaje actualizado correctamente!');
      navigate('/viajes'); // Volvemos a la lista
    } catch (error) {
      alert('Hubo un error al actualizar');
    }
  };

  if (cargando) return <p>⏳ Cargando datos del viaje...</p>;

  return (
    <div>
      <h2>Editar Viaje: {formulario.destino} ✏️</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '10px' }}>
        <label>Destino:</label>
        <input type="text" name="destino" value={formulario.destino} onChange={handleChange} required />
        
        <label>Descripción:</label>
        <textarea name="descripcion" value={formulario.descripcion} onChange={handleChange} required />
        
        <label>Precio (€):</label>
        <input type="number" name="precio" value={formulario.precio} onChange={handleChange} required />
        
        <label>Días:</label>
        <input type="number" name="dias" value={formulario.dias} onChange={handleChange} required />
        
        <label>URL de Imagen:</label>
        <input type="text" name="imagen_url" value={formulario.imagen_url || ''} onChange={handleChange} />
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button type="submit" style={{ background: '#ffc107', color: 'black', padding: '10px', border: 'none', cursor: 'pointer', flex: 1, fontWeight: 'bold' }}>
            💾 Guardar Cambios
          </button>
          <button type="button" onClick={() => navigate('/viajes')} style={{ background: '#6c757d', color: 'white', padding: '10px', border: 'none', cursor: 'pointer', flex: 1 }}>
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditarViaje;