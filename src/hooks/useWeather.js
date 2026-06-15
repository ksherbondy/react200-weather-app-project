import { useContext } from 'react';
import WeatherContext from '../context/WeatherContext';

// Standard OpenWeatherMap endpoint for current weather
const weather_api_url = "https://api.openweathermap.org/data/2.5/weather";

const useWeather = () => {
  const { state, dispatch } = useContext(WeatherContext);
  
  const fetchWeather = async (city) => {
    if (!city) return;
    dispatch({ type: 'FETCH_START' });

    // Grab the key from Vite's env object
    const apiKey = import.meta.env.VITE_API_KEY_WEATHER;

    try {
      // Direct call to OpenWeatherMap with the city, API key, and imperial units (Fahrenheit)
      const response = await fetch(
        `${weather_api_url}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=imperial`
      );
      
      if (!response.ok) {
        throw new Error('City not found or API error');
      }
      
      const data = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message || 'Something went wrong' });
    }
  };

  return { ...state, fetchWeather };
};

export default useWeather;