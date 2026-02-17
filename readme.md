# ✈️ Agencia ViajesFull - Proyecto Web Fullstack

## 💡 Idea y temática de la aplicación
**Agencia ViajesFull** es una aplicación web (Single Page Application) diseñada para gestionar el catálogo de destinos de una agencia de viajes. 

La plataforma permite a los usuarios visitantes explorar los diferentes viajes disponibles, viendo detalles como la duración, descripción y precio de cada destino. Además, cuenta con un panel de administración protegido por autenticación, desde el cual los administradores de la agencia pueden gestionar el catálogo completo mediante operaciones CRUD (Crear, Leer, Actualizar y Borrar viajes).

## 🛠️ Tecnologías utilizadas
El proyecto está desarrollado con una arquitectura Cliente-Servidor separada en dos bloques principales:

**Frontend (Cliente):**
* **React.js**: Librería principal para la construcción de interfaces de usuario.
* **React Router DOM**: Para la navegación y gestión de rutas de la SPA.
* **CSS / Estilos en línea**: Para el diseño responsive y estructuración visual.

**Backend (Servidor):**
* **Node.js y Express**: Para la creación del servidor web y la API REST.
* **MySQL**: Sistema de gestión de base de datos relacional.
* **CORS**: Para permitir peticiones seguras entre el frontend y el backend.
* **Dotenv**: Para la gestión segura de variables de entorno.

## 🚀 Instrucciones de instalación y ejecución

### Requisitos previos
* Tener instalado Node.js.
* Tener XAMPP (o similar) en ejecución con los servicios de Apache y MySQL activos.

### Paso 1: Configurar la Base de Datos
1. Abre phpMyAdmin (http://localhost/phpmyadmin).
2. Crea una base de datos llamada `agencia_viajes`.
3. Importa el archivo `base_de_datos.sql` incluido en la raíz de este proyecto.
4. *(Opcional)* Las credenciales de conexión ya están configuradas en el archivo `backend/.env`.

### Paso 2: Arrancar el Backend (Servidor Node)
1. Abre una terminal y navega hasta la carpeta `backend`:
    cd backend
2. Instala las dependencias:
    npm install
3. Arranca el servidor:
    npm start
*(El servidor se ejecutará en http://localhost:3001).*

### Paso 3: Arrancar el Frontend (React)
1. Abre **otra** terminal y navega hasta la carpeta `frontend`:
    cd frontend
2. Instala las dependencias:
    npm install
3. Arranca la aplicación en modo desarrollo:
    npm start
*(La aplicación se abrirá automáticamente en tu navegador en http://localhost:3000).*

## 📂 Estructura del proyecto

    proyecto_react/
    ├── backend/                  # Servidor y API REST
    │   ├── config/               # Conexión a la base de datos MySQL
    │   ├── controllers/          # Lógica de negocio (funciones CRUD)
    │   ├── routes/               # Definición de los endpoints (URLs de la API)
    │   ├── .env                  # Variables de entorno (puertos, credenciales BD)
    │   └── index.js              # Archivo principal y arranque del servidor
    │
    ├── frontend/                 # Aplicación visual en React
    │   ├── public/               # Archivos públicos e index.html
    │   └── src/
    │       ├── components/       # Componentes reutilizables (Header, Sidebar)
    │       ├── hooks/            # Custom Hooks (useViajes)
    │       ├── pages/            # Vistas principales (Home, Viajes, Detalles, Login)
    │       ├── services/         # Llamadas a la API del backend
    │       └── App.js            # Enrutador principal de React
    │
    ├── base_de_datos.sql         # Script de exportación de la BD
    └── README.md                 # Documentación del proyecto

## 🔐 Usuarios de prueba
Para comprobar el funcionamiento completo del sistema (rutas protegidas, creación, edición y borrado de viajes), es necesario iniciar sesión con credenciales de administrador. 

Puedes utilizar el siguiente usuario de prueba en el apartado "Iniciar Sesión":
* **Email:** `admin@agencia.com`
* **Contraseña:** `123456`

*(Nota: Los usuarios no autenticados solo podrán ver el listado de viajes y los detalles de los mismos, sin acceso a la edición).*