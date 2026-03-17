import React from 'react';

const Filtros = ({ zonas, filtros, setFiltros }) => {
  const handleChange = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  return (
    <div className="filtros-container">
      <select name="zona" onChange={handleChange} value={filtros.zona || ""}>
        <option value="">Todas las Zonas</option>
        {zonas.map(z => <option key={z} value={z}>{z}</option>)}
      </select>

      <select name="estado" onChange={handleChange} value={filtros.estado || ""}>
        <option value="">Todos los Estados</option>
        <option value="abierta">Abiertas</option>
        <option value="cerrada">Cerradas</option>
      </select>
    </div>
  );
};

export default Filtros;