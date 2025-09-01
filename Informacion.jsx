import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const enfermedadesData = {
  'corazon': {
    nombre: 'Enfermedad Cardíaca',
    descripcion: 'La enfermedad cardíaca, también conocida como enfermedad cardiovascular, es una de las principales causas de muerte en todo el mundo. Incluye una variedad de afecciones que afectan al corazón y los vasos sanguíneos, como la enfermedad de las arterias coronarias y los problemas de ritmo cardíaco. Los factores de riesgo comunes incluyen la presión arterial alta, el colesterol alto, el tabaquismo y la falta de ejercicio.',
    prevencion: [
      'Mantener una dieta saludable para el corazón y baja en grasas saturadas.',
      'Hacer ejercicio regularmente, al menos 30 minutos al día.',
      'Controlar la presión arterial y el colesterol.',
      'Evitar el tabaco y el consumo excesivo de alcohol.'
    ],
    tratamiento: [
      'Medicamentos para controlar la presión arterial, el colesterol o el ritmo cardíaco.',
      'Cambios en el estilo de vida, como dieta y ejercicio.',
      'Procedimientos médicos o cirugía para restaurar el flujo sanguíneo o reparar el corazón.'
    ],
    grafico: {
      titulo: 'Casos de enfermedades cardíacas por grupo de edad',
      data: [
        { edad: '18-35', Casos: 5000 },
        { edad: '36-50', Casos: 15000 },
        { edad: '51-65', Casos: 30000 },
        { edad: '65+', Casos: 55000 },
      ]
    }
  },
  'diabetes': {
    nombre: 'Diabetes',
    descripcion: `La diabetes es una enfermedad crónica en la que el cuerpo no puede producir o usar la insulina de manera efectiva. Esto conduce a un nivel alto de azúcar en la sangre.

*Diabetes de tipo 1:
La diabetes de tipo 1 (denominada anteriormente diabetes insulinodependiente, juvenil o de inicio en la infancia) se caracteriza por una producción deficiente de insulina y requiere la administración diaria de esta hormona. En 2017 había 9 millones de personas con diabetes de tipo 1, la mayoría de ellas en países de ingreso alto. Todavía no se conoce la causa de este tipo de diabetes, ni se sabe cómo prevenirla.

*Diabetes de tipo 2:
Afecta a la forma en que el cuerpo usa el azúcar (glucosa) para obtener energía, impidiendo que utilice adecuadamente la insulina, lo que puede aumentar las concentraciones de azúcar en la sangre si no se trata. Con el tiempo, la diabetes de tipo 2 puede causar daños graves al organismo, sobre todo a los nervios y los vasos sanguíneos. Se puede prevenir en muchos casos con un estilo de vida saludable. Los síntomas pueden ser leves y la enfermedad puede diagnosticarse años después de su inicio. Más del 95% de las personas con diabetes tienen el tipo 2.

*Diabetes gestacional:
Aparece durante el embarazo y se caracteriza por una hiperglucemia. Quienes la presentan tienen más riesgo de sufrir complicaciones durante el embarazo y el parto. Además, tanto la madre como el bebé tienen más riesgo de presentar diabetes de tipo 2 en el futuro. Se diagnostica mediante pruebas prenatales, no tanto por los síntomas.`,
    prevencion: [
      'Mantener un peso saludable y una dieta balanceada.',
      'Realizar actividad física regularmente.',
      'Monitorear los niveles de azúcar en la sangre si se tienen factores de riesgo.',
      'Limitar el consumo de alimentos procesados y azúcares.'
    ],
    tratamiento: [
      'Monitoreo constante del azúcar en la sangre.',
      'Medicamentos orales o inyecciones de insulina.',
      'Plan de alimentación y ejercicio personalizados.',
      'Educación y apoyo para el autocontrol de la enfermedad.'
    ],
    grafico: {
      titulo: 'Casos de diabetes por sexo. 2018-2021',
      data: [
        { año: '2018', Hombres: 10500, Mujeres: 17000 },
        { año: '2019', Hombres: 10000, Mujeres: 16500 },
        { año: '2020', Hombres: 4000, Mujeres: 5500 },
        { año: '2021', Hombres: 1000, Mujeres: 1500 },
      ]
    }
  },
  'cancer_pulmon': {
    nombre: 'Cáncer de Pulmón',
    descripcion: 'El cáncer de pulmón se origina cuando las células anormales crecen sin control en los tejidos del pulmón, formando tumores. Es el tipo de cáncer más letal en hombres y mujeres. La principal causa es el tabaquismo, aunque también puede afectar a no fumadores debido a la exposición al humo de segunda mano o a toxinas ambientales.',
    prevencion: [
      'No fumar y evitar la exposición al humo de segunda mano.',
      'Protegerse de la exposición a toxinas laborales como el asbesto.',
      'Realizar chequeos médicos regulares.',
      'Mantener un estilo de vida saludable para fortalecer el sistema inmunológico.'
    ],
    tratamiento: [
      'Cirugía para extirpar el tumor.',
      'Quimioterapia y radioterapia.',
      'Terapias dirigidas que atacan células cancerosas específicas.',
      'Inmunoterapia para ayudar al sistema inmunitario a combatir el cáncer.'
    ],
    grafico: {
      titulo: 'Casos de Cáncer de Pulmón por Grupo de Riesgo',
      data: [
        { categoria: 'Fumadores', Casos: 80000 },
        { categoria: 'No Fumadores', Casos: 20000 },
      ],
    },
  }
};

const Informacion = () => {
  const { id } = useParams();
  const [enfermedadActual, setEnfermedadActual] = useState(id || 'corazon');
  const enfermedad = enfermedadesData[enfermedadActual];
  const [selectedYear, setSelectedYear] = useState('2018');

  useEffect(() => {
    if (enfermedadActual === 'diabetes') {
      setSelectedYear(enfermedadesData.diabetes.grafico.data[0].año);
    }
  }, [enfermedadActual]);

  if (!enfermedad) {
    return (
      <div className="bg-gray-900 text-white min-h-screen p-8 text-center">
        <h1 className="text-3xl text-red-500">Enfermedad no encontrada.</h1>
        <p className="mt-4 text-gray-400">Por favor, selecciona una enfermedad de la lista.</p>
      </div>
    );
  }
  
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };
  
  const filteredData = enfermedadActual === 'diabetes'
    ? enfermedad.grafico.data.filter(item => item.año === selectedYear)
    : null;

  const heartData = enfermedadActual === 'corazon' ? enfermedad.grafico.data : null;
  const lungData = enfermedadActual === 'cancer_pulmon' ? enfermedad.grafico.data : null;

  return (
    <div className="bg-gray-900 text-white min-h-screen p-8 font-sans">
      <div className="max-w-10xl mx-auto px-10">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-400 mb-2">
            Información sobre Enfermedades
          </h1>
          <p className="text-gray-400">Selecciona una enfermedad para ver sus detalles</p>
        </header>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          {Object.keys(enfermedadesData).map(key => (
            <button
              key={key}
              onClick={() => setEnfermedadActual(key)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                enfermedadActual === key ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {enfermedadesData[key].nombre}
            </button>
          ))}
        </div>

        {enfermedad && (
          <div className="bg-gray-800 p-8 rounded-2xl shadow-xl transition-all duration-500 transform hover:shadow-2xl">
            <h2 className="text-3xl font-bold text-blue-400 mb-4">{enfermedad.nombre}</h2>
            
            <section className="mb-6">
              <p className="text-gray-300 whitespace-pre-wrap leading-relaxed text-lg">{enfermedad.descripcion}</p>
            </section>

            {/* Gráfico de Diabetes */}
            {enfermedadActual === 'diabetes' && (
              <section className="mb-6">
                <h3 className="text-2xl font-semibold text-indigo-400 mb-3 border-b border-gray-600 pb-1">
                  {enfermedad.grafico.titulo}
                </h3>
                <div className="flex justify-center mb-4">
                  <select
                    value={selectedYear}
                    onChange={handleYearChange}
                    className="p-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {enfermedad.grafico.data.map(item => (
                      <option key={item.año} value={item.año}>{item.año}</option>
                    ))}
                  </select>
                </div>
                <div className="bg-gray-900 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={filteredData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                      <XAxis dataKey="año" stroke="#a0aec0" />
                      <YAxis stroke="#a0aec0" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5560', borderRadius: '8px' }}
                        itemStyle={{ color: '#a0aec0' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '16px' }} />
                      <Bar dataKey="Hombres" fill="#4299e1" />
                      <Bar dataKey="Mujeres" fill="#dd6b20" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}

            {/* Gráfico de Enfermedad Cardíaca */}
            {enfermedadActual === 'corazon' && heartData && (
              <section className="mb-6">
                <h3 className="text-2xl font-semibold text-indigo-400 mb-3 border-b border-gray-600 pb-1">
                  {enfermedad.grafico.titulo}
                </h3>
                <div className="bg-gray-900 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={heartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                      <XAxis dataKey="edad" stroke="#a0aec0" />
                      <YAxis stroke="#a0aec0" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5560', borderRadius: '8px' }}
                        itemStyle={{ color: '#a0aec0' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '16px' }} />
                      <Bar dataKey="Casos" fill="#63b3ed" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}

            {/* Nuevo Gráfico de Cáncer de Pulmón */}
            {enfermedadActual === 'cancer_pulmon' && lungData && (
              <section className="mb-6">
                <h3 className="text-2xl font-semibold text-indigo-400 mb-3 border-b border-gray-600 pb-1">
                  {enfermedad.grafico.titulo}
                </h3>
                <div className="bg-gray-900 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={lungData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                      <XAxis dataKey="categoria" stroke="#a0aec0" />
                      <YAxis stroke="#a0aec0" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5560', borderRadius: '8px' }}
                        itemStyle={{ color: '#a0aec0' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '16px' }} />
                      <Bar dataKey="Casos" fill="#c53030" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}
            
            <section className="mb-6">
              <h3 className="text-2xl font-semibold text-indigo-400 mb-3 border-b border-gray-600 pb-1">
                Prevención
              </h3>
              <ul className="list-disc pl-6 text-gray-300 space-y-2">
                {enfermedad.prevencion.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-2xl font-semibold text-indigo-400 mb-3 border-b border-gray-600 pb-1">
                Tratamiento
              </h3>
              <ul className="list-disc pl-6 text-gray-300 space-y-2">
                {enfermedad.tratamiento.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Informacion;
