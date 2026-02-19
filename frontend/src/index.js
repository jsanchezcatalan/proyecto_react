import React from 'react';
import ReactDOM from 'react-dom/client';// Punto de entrada de la aplicación React. Aquí se renderiza el componente App dentro del elemento con id 'root' en el HTML. App es el componente principal que contiene toda la lógica de enrutamiento y diseño de la aplicación.
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));// Creamos la raíz de React y renderizamos el componente App dentro de ella. React.StrictMode es una herramienta para destacar problemas potenciales en la aplicación durante el desarrollo, pero no afecta el comportamiento en producción.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);