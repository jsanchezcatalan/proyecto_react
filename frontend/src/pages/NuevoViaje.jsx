// frontend/src/pages/NuevoViaje.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearViaje } from '../services/viajesService';

function NuevoViaje() {
  const navigate = useNavigate();
  // Estado para guardar lo que el usuario escribe en los inputs
  const [formulario, setFormulario] = useState({
    destino: '',
    descripcion: '',
    precio: '',
    dias: '',
    imagen_url: ''
  });

  // Función para actualizar el estado cada vez que se teclea algo
  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  // Función que se ejecuta al darle a "Guardar"
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    try {
      await crearViaje(formulario);
      alert('¡Viaje creado con éxito!');
      navigate('/viajes'); // Redirigimos a la lista de viajes
    } catch (error) {
      alert('Hubo un error al crear el viaje');
    }
  };

  return (
    <div>
      <h2>Añadir un Nuevo Viaje 🌍</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '10px' }}>
        
        <input type="text" name="destino" placeholder="Destino (Ej. París)" value={formulario.destino} onChange={handleChange} required />
        <textarea name="descripcion" placeholder="Descripción del viaje" value={formulario.descripcion} onChange={handleChange} required />
        <input type="number" name="precio" placeholder="Precio en €" value={formulario.precio} onChange={handleChange} required />
        <input type="number" name="dias" placeholder="Número de días" value={formulario.dias} onChange={handleChange} required />
        <input type="text" name="imagen_url" placeholder="URL de la imagen (Opcional)" value={formulario.imagen_url} onChange={handleChange} />
        
        <button type="submit" style={{ background: '#28a745', color: 'white', padding: '10px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Guardar Viaje
        </button>
      </form>
    </div>
  );
}

export default NuevoViaje;