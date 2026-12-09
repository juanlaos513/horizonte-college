import historia from "../../assets/img/historia.png";
import "./nosotros.css";

function Nosotros() {
  return (
    <main className="main">
      <section className="quienes">
        <img src={historia} alt="Imagen con el título Nuestra historia" />
        <div>
          <h2>Quiénes somos</h2>
          <p>El Colegio Horizonte nació en 2001 como una apuesta de la comunidad por una educación de calidad en el Cauca.</p>
        </div>
      </section>

      <div className="grid-3">
        <article className="tarjeta">
          <h3>Misión</h3>
          <p>Formar personas íntegras, críticas y competentes que aporten al desarrollo de su región.</p>
        </article>
        <article className="tarjeta">
          <h3>Visión</h3>
          <p>En 2030 ser reconocidos como el colegio líder en innovación educativa del suroccidente colombiano.</p>
        </article>
        <article className="tarjeta">
          <h3>Valores</h3>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </div>
    </main>
  );
}
export default Nosotros;