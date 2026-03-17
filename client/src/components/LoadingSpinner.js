import React from 'react';
import { FaTint } from 'react-icons/fa';

const LoadingSpinner = ({ mensaje = "Cargando datos de Guárico..." }) => {
  return (
    <div className="spinner-container">
      <div className="water-drop-loader">
        <FaTint className="drop-icon" />
      </div>
      <p>{mensaje}</p>
    </div>
  );
};

export default LoadingSpinner;