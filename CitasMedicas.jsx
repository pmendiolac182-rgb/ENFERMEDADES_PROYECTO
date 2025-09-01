// src/pages/CitasMedicas.jsx
import React, { useState, useRef, useEffect } from "react";

export default function CitasMedicas() {
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    dni: "",
    correo: "",
    telefono: "",
    fecha: "",
  });

  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        videoRef.current.play(); // 👈 aseguramos que arranque
      }
    } catch (err) {
      alert("Error al acceder a la cámara: " + err.message);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      ctx.drawImage(videoRef.current, 0, 0);
      setCapturedImage(canvasRef.current.toDataURL("image/png"));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ ...form, capturedImage });
    alert("Cita guardada ✅. Nos comunicaremos contigo ");
  };

  // 👇 esto re-asigna el stream al <video> si cambia
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-10 w-full max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-indigo-300">
          Registro Cita Médica
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Nombre completo"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="number"
              name="edad"
              value={form.edad}
              onChange={handleChange}
              placeholder="Edad"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="text"
              name="dni"
              value={form.dni}
              onChange={handleChange}
              placeholder="DNI"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              placeholder="Correo electrónico"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="text"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="Número de teléfono"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="date"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              placeholder="Fecha"
              className="p-3 rounded-lg bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          {/* Cámara */}
          <div className="mt-6 text-center">
            {!stream ? (
              <button
                type="button"
                onClick={startCamera}
                className="px-6 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition"
              >
                Activar Cámara
              </button>
            ) : (
              <div className="space-y-4">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted // 👈 importante en Chrome
                  className="w-64 h-48 mx-auto rounded-lg shadow bg-black"
                />
                <canvas ref={canvasRef} className="hidden" />
                <div className="flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="px-6 py-2 bg-green-600 rounded-lg hover:bg-green-500 transition"
                  >
                    Capturar
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-6 py-2 bg-red-600 rounded-lg hover:bg-red-500 transition"
                  >
                    Desactivar
                  </button>
                </div>
              </div>
            )}

            {/* Imagen capturada */}
            {capturedImage && (
              <div className="mt-4">
                <h3 className="text-sm text-gray-300">Imagen capturada:</h3>
                <img
                  src={capturedImage}
                  alt="capturada"
                  className="mt-2 w-40 mx-auto rounded-lg border border-gray-500"
                />
              </div>
            )}
          </div>

          {/* Botón enviar */}
          <button
            type="submit"
            className="w-full mt-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Guardar Cita
          </button>
        </form>
      </div>
    </div>
  );
}
