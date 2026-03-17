import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const AguaContext = createContext();

const initialState = {
  valvulas: [],
  zonas: [],
  estadisticas: {},
  loading: false,
  error: null
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_VALVULAS':
      return { ...state, valvulas: action.payload, loading: false };
    case 'SET_ZONAS':
      return { ...state, zonas: action.payload, loading: false };
    case 'SET_ESTADISTICAS':
      return { ...state, estadisticas: action.payload, loading: false };
    case 'ERROR':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const AguaProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchValvulas = async (filtros = {}) => {
    dispatch({ type: 'LOADING' });
    try {
      const params = new URLSearchParams(filtros);
      // CORRECCIÓN: Se agregaron backticks ` `
      const res = await axios.get(`/api/valvulas?${params}`);
      dispatch({ type: 'SET_VALVULAS', payload: res.data });
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.message });
    }
  };

  const fetchZonas = async () => {
    try {
      const res = await axios.get('/api/zonas');
      dispatch({ type: 'SET_ZONAS', payload: res.data });
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.message });
    }
  };

  const fetchEstadisticas = async () => {
    try {
      const res = await axios.get('/api/estadisticas');
      dispatch({ type: 'SET_ESTADISTICAS', payload: res.data });
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.message });
    }
  };

  const toggleValvula = async (id, estado) => {
    try {
      // CORRECCIÓN: Se agregaron backticks ` `
      await axios.put(`/api/valvulas/${id}/estado`, { estado });
      fetchValvulas();
      fetchEstadisticas(); // Tip: Actualiza estadísticas también al cambiar estado
    } catch (error) {
      dispatch({ type: 'ERROR', payload: error.message });
    }
  };

  useEffect(() => {
    fetchZonas();
    fetchValvulas();
    fetchEstadisticas();
  }, []);

  return (
    <AguaContext.Provider value={{
      ...state,
      fetchValvulas,
      toggleValvula
    }}>
      {children}
    </AguaContext.Provider>
  );
};

// Tip extra: Exportar un hook para usar el context más fácil
export const useAgua = () => useContext(AguaContext);