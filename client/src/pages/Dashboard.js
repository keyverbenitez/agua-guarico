import React from 'react';
import { Link } from 'react-router-dom';
import { useAgua } from '../context/AguaContext';
import { FaTint, FaMapMarkedAlt, FaChartBar, FaPlus } from 'react-icons/fa';
import Logo from '../assets/logo-agua-guarico.jpg';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { estadisticas, valvulas, loading } = useAgua();

  const criticas = valvulas.filter(v => v.dias_sin_agua_real > 15).length;

  return (
    <div className="dashboard">
      <div className="hero">
        <img src={Logo} alt="Logo Agua Guárico" className="logo-hero" />
        <h1>Sistema de Gestión de Agua</h1>
        <p className="subtitle">Estado Guárico - Venezuela</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card abierta">
          <FaTint className="stat-icon" />
          <h3>{estadisticas.valvulas_abiertas || 0}</h3>
          <p>Válvulas Abiertas</p>
        </div>
        <div className="stat-card cerrada">
          <FaTint className="stat-icon" />
          <h3>{estadisticas.valvulas_cerradas || 0}</h3>
          <p>Válvulas Cerradas</p>
        </div>
        <div className="stat-card critica">
          <FaTint className="stat-icon" />
          <h3>{criticas}</h3>
          <p>Críticas ( días)</p>
        </div>
        <div className="stat-card total">
          <FaTint className="stat-icon" />
          <h3>{estadisticas.total_valvulas || 0}</h3>
          <p>Total Válvulas</p>
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/valvulas" className="btn btn-primary">
          <FaMapMarkedAlt /> Ver Todas las Válvulas
        </Link>
        <Link to="/nueva-valvula" className="btn btn-success">
          <FaPlus /> Nueva Válvula
        </Link>
        <Link to="/estadisticas" className="btn btn-info">
          <FaChartBar /> Estadísticas
        </Link>
      </div>

      {loading && <div className="loading">Cargando datos...</div>}
    </div>
  
); 
};
export default Dashboard;