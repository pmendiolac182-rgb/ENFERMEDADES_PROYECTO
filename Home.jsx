import React, { useState } from "react";
import Card from "../components/Card";

// 📊 Componentes de gráficos dinámicos
import DiabetesCharts from "../components/DiabetesCharts";
import CancerCharts from "../components/CancerCharts";
import HeartCharts from "../components/HeartCharts";

// 📊 Componentes de gráficos generales (siempre visibles)
import BmiGauge from "../components/BmiGauge";
import AgeGenderChart from "../components/AgeGenderChart";
import HabitsChart from "../components/HabitsChart";
import FamilyHistoryChart from "../components/FamilyHistoryChart";

// 🧪 Test Virtual
import VirtualTest from "../components/VirtualTest";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("diabetes");
  const [showVirtualTest, setShowVirtualTest] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-800 via-indigo-700 to-blue-700 px-4 sm:px-6 lg:px-8 py-8 text-gray-100 space-y-10">

      {/* 🔘 Botón para abrir el VirtualTest */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setShowVirtualTest(true)}
          className="py-3 px-6 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Abrir Diagnóstico Virtual
        </button>
      </div>

      {/* 🔄 Modal del VirtualTest */}
      {showVirtualTest && <VirtualTest onClose={() => setShowVirtualTest(false)} />}

      {/* 🔘 Selector de categoría */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setSelectedCategory("diabetes")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            selectedCategory === "diabetes"
              ? "bg-green-500 text-white"
              : "bg-white/20 text-gray-200 hover:bg-white/30"
          }`}
        >
          Diabetes
        </button>
        <button
          onClick={() => setSelectedCategory("cancer")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            selectedCategory === "cancer"
              ? "bg-red-500 text-white"
              : "bg-white/20 text-gray-200 hover:bg-white/30"
          }`}
        >
          Cáncer de Pulmón
        </button>
        <button
          onClick={() => setSelectedCategory("heart")}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            selectedCategory === "heart"
              ? "bg-blue-500 text-white"
              : "bg-white/20 text-gray-200 hover:bg-white/30"
          }`}
        >
          Enfermedades Cardíacas
        </button>
      </div>

      {/* 🔄 Contenido dinámico */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedCategory === "diabetes" && <DiabetesCharts />}
        {selectedCategory === "cancer" && <CancerCharts />}
        {selectedCategory === "heart" && <HeartCharts />}
      </div>

      {/* 📊 Contenido fijo (información general del paciente) */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4 text-center text-white">
          Perfil General de los pacientes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="IMC" className="bg-white/20 backdrop-blur-md border border-white/20">
            <BmiGauge />
          </Card>
          <Card title="Edad y Género" className="bg-white/20 backdrop-blur-md border border-white/20">
            <AgeGenderChart />
          </Card>
          <Card title="Hábitos" className="bg-white/20 backdrop-blur-md border border-white/20">
            <HabitsChart />
          </Card>
          <Card title="Historial Familiar" className="bg-white/20 backdrop-blur-md border border-white/20">
            <FamilyHistoryChart />
          </Card>
        </div>
      </div>
    </div>
  );
}
