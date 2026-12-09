import { Link } from "react-router-dom";
import "./inicio.css";

function Inicio() {
  return (
    <main className="main">
      <section className="banner">
        <h2>Bienvenidos al Colegio Horizonte</h2>
        <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
        <Link to="/admisiones" className="boton">Inscríbete ahora</Link>
      </section>

      <h2>¿Por qué elegirnos?</h2>
      <div className="grid-3">
        <article className="tarjeta razon">
          <h3>Docentes calificados</h3>
          <p>Profesores con formación de posgrado y actualización constante.</p>
        </article>
        <article className="tarjeta razon">
          <h3>Laboratorios modernos</h3>
          <p>Salas de sistemas, robótica y ciencias naturales.</p>
        </article>
        <article className="tarjeta razon">
          <h3>Formación integral</h3>
          <p>Arte, deporte y convivencia como parte del día a día.</p>
        </article>
      </div>
    </main>
  );
}
export default Inicio;