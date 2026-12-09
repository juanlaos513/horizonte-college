import { useState } from "react";
import contacto from "../../assets/img/contacto.png";
import "./contacto.css";

function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    e.target.reset();
  };

  return (
    <main className="main">
      <h2>Contáctanos</h2>
      <section className="contacto">
        <div>
          <img src={contacto} alt="Imagen con el título Contáctanos" />
          <p>Escríbenos y te responderemos en menos de 24 horas hábiles.</p>
        </div>

        <form className="tarjeta formulario" onSubmit={manejarEnvio}>
          <label htmlFor="nombre">Nombre completo</label>
          <input type="text" id="nombre" required />

          <label htmlFor="correo">Correo electrónico</label>
          <input type="email" id="correo" required />

          <label htmlFor="asunto">Asunto</label>
          <select id="asunto">
            <option>Información general</option>
            <option>Admisiones</option>
            <option>Programas</option>
            <option>Otro</option>
          </select>

          <label htmlFor="mensaje">Mensaje</label>
          <textarea id="mensaje" rows="5" required></textarea>

          <button type="submit" className="boton">Enviar</button>
          {enviado && <p className="exito">¡Mensaje enviado! Te responderemos pronto.</p>}
        </form>
      </section>
    </main>
  );
}
export default Contacto;