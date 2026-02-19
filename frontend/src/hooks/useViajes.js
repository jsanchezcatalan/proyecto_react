// frontend/src/hooks/useViajes.js
import { useState, useEffect } from 'react';// Hook personalizado para manejar la lógica de obtener viajes desde el backend. Este hook se puede reutilizar en cualquier componente que necesite acceder a la lista de viajes, como Viajes.jsx o NuevoViaje.jsx.
import { obtenerViajes } from '../services/viajesService';// Importamos la función que hace la llamada a la API para obtener los viajes

export const useViajes = () => {// Definimos los estados para almacenar los viajes, el estado de carga y cualquier error que pueda ocurrir durante la obtención de los datos
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {// useEffect para cargar los viajes cuando el componente se monta. La función cargarDatos es asíncrona porque la llamada a obtenerViajes devuelve una promesa.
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