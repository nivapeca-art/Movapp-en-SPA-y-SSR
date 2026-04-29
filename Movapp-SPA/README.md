# 🎬 MovieApp SPA (React)

## 📌 Descripción

Aplicación web desarrollada como **Single Page Application (SPA)** utilizando React. Permite a los usuarios explorar películas populares, buscar títulos en tiempo real y visualizar detalles de cada película.

Los datos se obtienen desde la API de The Movie Database (TMDB).

---

## 🚀 Funcionalidades

* 🏠 Página de inicio con películas populares
* 🔍 Búsqueda dinámica con debounce
* 🎬 Página de detalle de cada película
* 🔄 Navegación sin recarga (React Router)
* 🎨 Interfaz moderna tipo streaming

---

## 🛠️ Tecnologías utilizadas

* React
* React Router DOM
* JavaScript (ES6+)
* CSS
* API: The Movie Database (TMDB)

---

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── FichaPelicula.jsx
│
├── pages/
│   ├── Inicio.jsx
│   ├── Buscar.jsx
│   ├── DetallePelicula.jsx
│
├── services/
│   └── api.js
```

---

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:

```
git clone <URL_DEL_REPO>
```

2. Instalar dependencias:

```
npm install
```

3. Crear archivo `.env`:

```
VITE_TMDB_APIKEY=tu_api_key
```

4. Ejecutar el proyecto:

```
npm run dev
```

---

## 🧠 Explicación técnica

La aplicación utiliza React Router para manejar las rutas en el cliente:

* `/` → Página de inicio
* `/pelicula/:id` → Detalle
* `/buscar` → Búsqueda

La búsqueda implementa un **debounce** para optimizar llamadas a la API y mejorar el rendimiento.

---

