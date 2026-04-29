import { useEffect, useState } from "react";
import { getPeliculaPorId } from "../services/api";
import { useParams } from "react-router-dom";
import "../css/detallePelicula.css"

function PeliculaDetalle() {
  const { id } = useParams();
  const [pelicula, setPelicula] = useState(null);

  useEffect(() => {
    if (!id) return;
    getPeliculaPorId(id).then(setPelicula);
  }, [id]);

  if (!pelicula) return <p>Cargando...</p>;

  const imgUrl = `https://image.tmdb.org/t/p/w500${pelicula.poster_path}`;

  return (
    <div className="detalle-container">
      <h1 className="titulo">{pelicula.title}</h1>

      <div className="detalle-grid">
        <img src={imgUrl} alt={pelicula.title} />

        <div className="info">
          <p>⭐ {pelicula.vote_average}</p>
          <p>⏱️ {pelicula.runtime} min</p>
          <p>
            🎭 {pelicula.genres?.map((g) => g.name).join(", ")}
          </p>
          <p>{pelicula.overview}</p>
        </div>
      </div>
    </div>
  );
}

export default PeliculaDetalle;