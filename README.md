# 🎬 MovieApp – SPA & SSR (React + Next.js)

## 📌 Descripción

Este proyecto consiste en el desarrollo de una aplicación web para la exploración de películas utilizando dos enfoques distintos:

* 🔹 **SPA (Single Page Application)** con React
* 🔹 **SSR (Server-Side Rendering)** con Next.js

Ambas versiones consumen datos desde la API de The Movie Database (TMDB) y permiten a los usuarios visualizar, buscar y explorar películas.

El objetivo principal es comparar ambos modelos de renderizado y entender sus diferencias en rendimiento, estructura y experiencia de usuario, cada versión tiene su README.md.

---

## 🚀 Funcionalidades

### 🔹 Comunes en ambas versiones

* 🏠 Visualización de películas populares
* 🎬 Página de detalle de cada película
* 🔍 Búsqueda de películas por título
* 🎨 Interfaz moderna tipo plataforma de streaming

### 🔹 SPA (React)

* Navegación sin recarga usando React Router
* Búsqueda dinámica con debounce
* Renderizado en el cliente

### 🔹 SSR (Next.js)

* Renderizado en servidor (SSR)
* Mejor rendimiento inicial y SEO
* Sistema de rutas basado en archivos (`app/`)
* Uso de Server Components y Client Components
* Banner destacado tipo Netflix

---

## 🛠️ Tecnologías utilizadas

* React
* Next.js
* JavaScript (ES6+)
* CSS / CSS Modules
* API: The Movie Database (TMDB)

---

## 📁 Estructura del proyecto

El proyecto está dividido en dos aplicaciones independientes:

```id="g6c4jc"
movieapp-spa/   → versión React (SPA)
movieapp-ssr/   → versión Next.js (SSR)
```

---

## ⚙️ Instalación y ejecución

### 🔹 SPA (React)

```bash id="r5h4n3"
cd movieapp-spa
npm install
```

Crear archivo `.env`:

```bash id="7kh9qe"
VITE_TMDB_APIKEY=tu_api_key
```

Ejecutar:

```bash id="aqgqrs"
npm run dev
```

---

### 🔹 SSR (Next.js)

```bash id="b9a6c6"
cd movieapp-ssr
npm install
```

Crear archivo `.env.local`:

```bash id="jjh1cm"
NEXT_PUBLIC_TMDB_APIKEY=tu_api_key
```

Ejecutar:

```bash id="m1zq6q"
npm run dev
```

Abrir en navegador:

```bash id="u4ozlq"
http://localhost:3000
```

---

## 🧠 Explicación técnica

### 🔸 SPA (React)

* Uso de `useEffect` y `useState` para consumir la API
* Navegación mediante React Router
* Renderizado completamente en el cliente

### 🔸 SSR (Next.js)

* Uso de funciones `async` directamente en los componentes
* Consumo de API con `fetch` en el servidor
* Uso de `{ cache: "no-store" }` para evitar cacheo
* Implementación de rutas dinámicas (`/movie/[id]`)
* Separación entre Server Components y Client Components

---

## 📊 Comparativa SPA vs SSR

| Característica | SPA (React) | SSR (Next.js) |
| -------------- | ----------- | ------------- |
| Renderizado    | Cliente     | Servidor      |
| SEO            | Limitado    | Mejorado      |
| Carga inicial  | Más lenta   | Más rápida    |
| Navegación     | Muy fluida  | Fluida        |
| Complejidad    | Media       | Media/Alta    |

---

## 🚀 Posibles mejoras

* Implementación de favoritos
* Animaciones y transiciones
* Deploy en producción (Vercel)
* Paginación de resultados
* Mejoras en accesibilidad

---

## 📌 Conclusión

El desarrollo de ambas versiones permite comprender las diferencias entre una SPA tradicional y una aplicación con renderizado en servidor.

Mientras que React ofrece una experiencia altamente interactiva en el cliente, Next.js aporta mejoras significativas en rendimiento, SEO y arquitectura.

---

## 👤 Autor

Proyecto desarrollado como práctica académica.
