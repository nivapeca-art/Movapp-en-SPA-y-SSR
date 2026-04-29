const API_KEY = import.meta.env.VITE_TMDB_APIKEY;
const BASE_URL = "https://api.themoviedb.org/3";

//Obtener información de las peliculas
export const getPeliculasPopulares = async () => {
  const respuesta = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`);
  const data = await respuesta.json();
  return data.results;
};
//Buscar peliculas
export const buscarPelicula = async (query) => {
  const respuesta = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=es-ES`
  );
  const data = await respuesta.json();
  return data.results;
};
//Obtener peliculas por ID
export const getPeliculaPorId = async (id) => {
  const respuesta = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=es-ES`
  );
  const data = await respuesta.json();
  return data;
};

console.log("API KEY:", API_KEY);