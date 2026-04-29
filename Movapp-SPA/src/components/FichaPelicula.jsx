import { Link } from "react-router-dom";
import '../css/fichaPelicula.css';

function FichaPelicula ({pelicula}){
  const imgUrl =`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`;

  return (
    <div style={{ width: "200px"}}>
      <Link to={`/pelicula/${pelicula.id}`} className="movie-card">
        <img src={imgUrl} alt={pelicula.title} style={{ width: "100%" }} />
        <div className="overlay">
        <h3>{pelicula.title}</h3>
        <p className="descripcion">{pelicula.overview}</p>
        </div>
      </Link>
    </div>
  );
}
export default FichaPelicula;