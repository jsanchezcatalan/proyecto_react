// frontend/src/hooks/useViajes.js
import { useState, useEffect } from 'react';
import { obtenerViajes } from '../services/viajesService';

export const useViajes = () => {
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const datos = await obtenerViajes();
        setViajes(datos);
      } catch (err) {
        setError('No se pudieron cargar los viajes.');
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  return { viajes, setViajes, cargando, error };
};