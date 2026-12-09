import { Routes, Route } from "react-router-dom";
import Header from "./componentes/header/header";
import Navbar from "./componentes/navbar/navbar";
import Footer from "./componentes/footer/footer";
import Inicio from "./pages/inicio/inicio";
import Nosotros from "./pages/nosotros/nosotros";
import Programas from "./pages/programas/programas";
import Admisiones from "./pages/admisiones/admisiones";
import Contacto from "./pages/contacto/contacto";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;