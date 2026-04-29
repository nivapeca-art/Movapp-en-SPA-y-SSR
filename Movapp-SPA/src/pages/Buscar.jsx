import { useEffect, useState } from "react";
import { buscarPelicula } from "../services/api";
import '../css/buscar.css';
import { Link } from "react-router-dom";

function Buscar() {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    if (query.trim() === "") {
      setResultados([]);
      return;
    }

    const timeout = setTimeout(() => {
      buscarPelicula(query).then(setResultados);
    }, 500); // debounce (medio segundo)

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div>
      {/* Buscador de peliculas */}
      <input
        className="buscador-input"
        type="text"
        placeholder="Buscar película..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {/* Contenedor de las peliculas */}
      <div className="grid">
        {resultados.map((p) => (
          <Link to={`/pelicula/${p.id}`} key={p.id} className="card">
            <img
              src={
                p.poster_path
                  ? `https://image.tmdb.org/t/p/w300${p.poster_path}`
                  : "https://via.placeholder.com/300"
              }
              alt={p.title}
            />
            <p>{p.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Buscar;