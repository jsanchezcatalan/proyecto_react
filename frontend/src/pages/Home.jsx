// frontend/src/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      
      {/* Título principal */}
      <h1 style={{ fontSize: '3rem', color: '#0056b3', marginBottom: '10px' }}>
        ¡Tu próxima aventura empieza aquí! ✈️🌍
      </h1>
      
      {/* Subtítulo descriptivo */}
      <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6' }}>
        En <strong>Agencia ViajesFull</strong> te ofrecemos las mejores experiencias alrededor del mundo. 
        Ya sea que busques relajarte en una playa paradisíaca o explorar ciudades históricas, tenemos el viaje perfecto para ti.
      </p>
      
      {/* Botón de llamada a la acción (Call to Action) */}
      <button 
        onClick={() => navigate('/viajes')}
        style={{ 
          padding: '15px 30px', 
          fontSize: '1.2rem', 
          background: '#28a745', 
          color: 'white', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer',
          fontWeight: 'bold',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
      >
        🗺️ Explorar Destinos
      </button>

      {/* Tarjetas informativas de relleno para que quede profesional */}
      <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', width: '220px', border: '1px solid #ddd', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0 }}>🔒 Compra Segura</h3>
          <p style={{ margin: 0, color: '#666' }}>Garantía y protección en todas tus reservas.</p>
        </div>
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', width: '220px', border: '1px solid #ddd', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0 }}>⭐ Mejores Precios</h3>
          <p style={{ margin: 0, color: '#666' }}>Ofertas exclusivas y sin comisiones ocultas.</p>
        </div>
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', width: '220px', border: '1px solid #ddd', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0 }}>📞 Soporte 24/7</h3>
          <p style={{ margin: 0, color: '#666' }}>Te acompañamos antes, durante y después del viaje.</p>
        </div>
      </div>

    </div>
  );
}

export default Home;