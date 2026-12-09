import { Link, useLocation } from "react-router-dom";
import "./navbar.css";

const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/nosotros", texto: "Nosotros" },
  { to: "/programas", texto: "Programas" },
  { to: "/admisiones", texto: "Admisiones" },
  { to: "/contacto", texto: "Contacto" },
];

function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      {enlaces.map((e) => (
        <Link
          key={e.to}
          to={e.to}
          className={pathname === e.to ? "navbar__link activo" : "navbar__link"}
        >
          {e.texto}
        </Link>
      ))}
    </nav>
  );
}
export default Navbar;