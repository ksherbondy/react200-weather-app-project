import { createContext, useReducer, createElement } from 'react';

const WeatherContext = createContext();

const initialState = {
  loading: false,
  error: null,
  data: null,
};

const weatherReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null, data: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, error: null, data: action.payload };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload, data: null };
    default:
      return state;
  }
};

export const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  // Replaces: <WeatherContext.Provider value={{ state, dispatch }}>{children}</WeatherContext.Provider>
  return createElement(
    WeatherContext.Provider,
    { value: { state, dispatch } },
    children
  );
};

export default WeatherContext;