import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgua } from '../context/AguaContext';
import { FaPlusCircle, FaMapMarkerAlt, FaCity, FaSave, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';

const NuevaValvula = () => {
  const { zonas, fetchValvulas } = useAgua();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    nombre: '',
    zona: '',
    latitud: '',
    longitud: ''
  });

  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    
    try {
      await axios.post('/api/valvulas', formData);
      await fetchValvulas(); // Refrescar la lista global
      alert('✅ Válvula registrada con éxito en el sistema.');
      navigate('/valvulas'); // Redirigir a la lista
    } catch (error) {
      console.error("Error al registrar:", error);
      alert('❌ Error al guardar la válvula. Revisa la conexión con el servidor.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="form-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Volver
      </button>

      <div className="form-card">
        <h2><FaPlusCircle /> Registrar Nueva Válvula</h2>
        <p className="form-subtitle">Ingrese los datos para el monitoreo de red en Guárico</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FaCity /> Nombre de la Válvula / Sector</label>
            <input 
              type="text" 
              name="nombre" 
              placeholder="Ej: Válvula Principal Sector El Faro" 
              required 
              value={formData.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaMapMarkerAlt /> Zona / Municipio</label>
            <select name="zona" required value={formData.zona} onChange={handleChange}>
              <option value="">Seleccione una zona...</option>
              {zonas.map(zona => (
                <option key={zona} value={zona}>{zona}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Latitud</label>
              <input 
                type="number" 
                step="any" 
                name="latitud" 
                placeholder="Ej: 9.341" 
                value={formData.latitud}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Longitud</label>
              <input 
                type="number" 
                step="any" 
                name="longitud" 
                placeholder="Ej: -67.361" 
                value={formData.longitud}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="btn-save" disabled={enviando}>
            {enviando ? 'Guardando...' : <><FaSave /> Guardar Válvula</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NuevaValvula;