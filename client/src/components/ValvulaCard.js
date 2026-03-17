import React from 'react';
import { useAgua } from '../context/AguaContext';
import { FaTint, FaCalendarAlt, FaMapMarkerAlt, FaPowerOff } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ValvulaCard = ({ valvula }) => {
  const { toggleValvula } = useAgua();
  
  const diasSinAgua = valvula.dias_sin_agua_real || 0;
  const esCritica = diasSinAgua > 7;

  return (
    <div className={`valvula-card ${valvula.estado} ${esCritica ? 'critica' : ''}`}>
      <div className="card-header">
        <FaMapMarkerAlt className="icon-map" />
        <span className="zona-tag">{valvula.zona}</span>
        <div className={`status-indicator ${valvula.estado}`}></div>
      </div>

      <div className="card-body">
        <h3>{valvula.nombre}</h3>
        <p className="dias-info">
          <FaCalendarAlt /> 
          <strong> {Math.round(diasSinAgua)}</strong> días sin suministro
        </p>
        <div className="coordenadas">
          <small>Lat: {valvula.latitud} | Lon: {valvula.longitud}</small>
        </div>
      </div>

      <div className="card-actions">
        <button 
          onClick={() => toggleValvula(valvula.id, valvula.estado === 'abierta' ? 'cerrada' : 'abierta')}
          className={`btn-toggle ${valvula.estado}`}
        >
          <FaPowerOff /> {valvula.estado === 'abierta' ? 'Cerrar Válvula' : 'Abrir Válvula'}
        </button>
        <Link to={`/valvula/${valvula.id}`} className="btn-details">
          Ver Historial
        </Link>
      </div>
    </div>
  );
};

export default ValvulaCard;