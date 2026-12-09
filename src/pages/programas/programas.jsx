import primaria from "../../assets/img/primaria.png";
import secundaria from "../../assets/img/secundaria.png";
import media from "../../assets/img/media-tecnica.png";
import "./programas.css";

const programas = [
  { img: primaria, alt: "Ilustración del programa de Primaria", titulo: "Primaria", texto: "Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno." },
  { img: secundaria, alt: "Ilustración del programa de Secundaria", titulo: "Secundaria", texto: "Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional." },
  { img: media, alt: "Ilustración del programa de Media técnica", titulo: "Media técnica", texto: "Grados 10.° y 11.° con énfasis en desarrollo de software, en articulación con el SENA." },
];

function Programas() {
  return (
    <main className="main">
      <h2>Nuestros programas</h2>
      <div className="grid-3">
        {programas.map((p) => (
          <article key={p.titulo} className="tarjeta programa">
            <img src={p.img} alt={p.alt} />
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
export default Programas;