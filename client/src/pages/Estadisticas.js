import React from 'react';
import { useAgua } from '../context/AguaContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { FaChartPie, FaChartBar, FaInfoCircle } from 'react-icons/fa';

// Registrar componentes de Chart.js
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Estadisticas = () => {
  const { estadisticas, valvulas } = useAgua();

  // Datos para Gráfico de Torta (Abiertas vs Cerradas)
  const dataPie = {
    labels: ['Abiertas', 'Cerradas'],
    datasets: [
      {
        data: [estadisticas.valvulas_abiertas, estadisticas.valvulas_cerradas],
        backgroundColor: ['#28a745', '#dc3545'],
        borderColor: ['#ffffff', '#ffffff'],
        borderWidth: 2,
      },
    ],
  };

  // Procesar datos para Gráfico de Barras (Válvulas por Zona)
  const zonasLabels = [...new Set(valvulas.map(v => v.zona))];
  const dataBarras = {
    labels: zonasLabels,
    datasets: [
      {
        label: 'Válvulas Totales',
        data: zonasLabels.map(z => valvulas.filter(v => v.zona === z).length),
        backgroundColor: '#007ACC',
      }
    ],
  };

  return (
    <div className="stats-page">
      <div className="stats-header">
        <h1><FaChartBar /> Panel de Indicadores</h1>
        <p>Análisis en tiempo real del sistema de agua - Estado Guárico</p>
      </div>

      <div className="charts-grid">
        {/* Gráfico Circular */}
        <div className="chart-card">
          <h3><FaChartPie /> Disponibilidad del Servicio</h3>
          <div className="chart-container">
            <Pie data={dataPie} />
          </div>
          <p className="chart-footer">
            <FaInfoCircle /> Representación porcentual de válvulas operativas.
          </p>
        </div>

        {/* Gráfico de Barras */}
        <div className="chart-card">
          <h3><FaChartBar /> Distribución por Zonas</h3>
          <div className="chart-container">
            <Bar data={dataBarras} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
          <p className="chart-footer">
            <FaInfoCircle /> Cantidad de infraestructura monitoreada por municipio.
          </p>
        </div>
      </div>

      <div className="resumen-textual">
        <div className="resumen-item">
          <h4>Total Infraestructura</h4>
          <span>{estadisticas.total_valvulas} Unidades</span>
        </div>
        <div className="resumen-item">
          <h4>Estado Crítico</h4>
          <span>{valvulas.filter(v => v.dias_sin_agua_real > 7).length} Sectores</span>
        </div>
      </div>
    </div>
  );
};

export default Estadisticas;