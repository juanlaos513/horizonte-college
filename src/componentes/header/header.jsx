import logo from "../../assets/img/logo.png";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__contenido">
        <img src={logo} alt="Logo del Colegio Horizonte" />
        <div>
          <h1>Colegio Horizonte</h1>
          <p>Educamos para transformar el futuro</p>
        </div>
      </div>
    </header>
  );
}
export default Header;