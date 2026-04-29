// src/components/Navbar.jsx

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "10px",
      background: "#10101a",
      color: "#fff",
      padding: "15px"
    }}>
      <Link to="/">Inicio</Link>
      <Link to="/buscar">Buscar</Link>
    </nav>
  );
}

export default Navbar;