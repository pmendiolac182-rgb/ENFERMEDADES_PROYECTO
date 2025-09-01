import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Informacion from "./pages/Informacion";
import CitasMedicas from "./pages/CitasMedicas";


export default function App() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  return (
    <>
      {/* Sidebar fijo */}
      <Sidebar expanded={sidebarExpanded} setExpanded={setSidebarExpanded} />

      {/* Contenedor principal que se desplaza según sidebar */}
      <div className={`min-h-screen transition-all duration-300 ${sidebarExpanded ? "ml-56" : "ml-20"}`}>
        {/* Si antes tenías un header, colócalo aquí (opcional) */}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Informacion" element={<Informacion />} />
          <Route path="/citas-medicas" element={<CitasMedicas />} />
        </Routes>

        <footer className="mt-16 border-t border-white/10 py-8 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Predicción de Enfermedades — UI en azules y morados.
        </footer>
      </div>
    </>
  );
}