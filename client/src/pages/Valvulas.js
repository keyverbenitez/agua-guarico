import React, { useState, useEffect } from 'react';
import { useAgua } from '../context/AguaContext';
import { FaMapMarkedAlt } from 'react-icons/fa'; // <-- ESTA ES LA LÍNEA QUE FALTA
import ValvulaCard from '../components/ValvulaCard';
import Filtros from '../components/Filtros';

const Valvulas = () => {
  const { valvulas, fetchValvulas, zonas } = useAgua();
  const [filtros, setFiltros] = useState({});

  useEffect(() => {
    fetchValvulas(filtros);
  }, [filtros]);

  return (
    <div className="valvulas-page">
      <h1><FaMapMarkedAlt /> Gestión de Válvulas</h1>
      
      <Filtros 
        zonas={zonas} 
        filtros={filtros} 
        setFiltros={setFiltros}
      />

      <div className="valvulas-grid">
        {valvulas.map(valvula => (
          <ValvulaCard key={valvula.id} valvula={valvula} />
        ))}
      </div>
    </div>
  );
};

export default Valvulas;