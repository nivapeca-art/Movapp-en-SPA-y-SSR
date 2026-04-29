import { useEffect,useState } from "react";
import { getPeliculasPopulares } from "../services/api";
import FichaPelicula from "../components/FichaPelicula";

function Inicio(){
  const [peliculas, setPeliculas]=useState([]);

  useEffect(() => {
    getPeliculasPopulares().then(setPeliculas);
  }, []);

  return(
    <div>
      <h1>Peliculas Populares</h1>
      <div style={{display:"flex",flexWrap:"wrap",gap:"40px", margin:"30px"}}>
        {peliculas.map(pelicula => (
          <FichaPelicula key={pelicula.id} pelicula={pelicula}/>
        ))}
      </div>  
    </div>  
  );
}
export default Inicio;