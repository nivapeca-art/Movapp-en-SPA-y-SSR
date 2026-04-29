import { BrowserRouter, Routes, Route } from "react-router-dom";
import Buscar from "./pages/Buscar"
import DetallePelicula from "./pages/DetallePelicula";
import Inicio from "./pages/Inicio";
import Navbar from "./components/NavBar";


function App() {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/buscar" element={<Buscar />}></Route>
      <Route path="/pelicula/:id" element={<DetallePelicula />}></Route>
      <Route path="/" element={<Inicio />}></Route>
    </Routes>
    </BrowserRouter>
  );
}
export default App
