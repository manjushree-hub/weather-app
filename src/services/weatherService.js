import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE = "https://api.openweathermap.org/data/2.5";

export const getWeatherByCity = (city) =>
  axios.get(`${BASE}/weather?q=${city}&appid=${API_KEY}&units=metric`);

export const getWeatherByCoords = (lat, lon) =>
  axios.get(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

export const getForecastByCity = (city) =>
  axios.get(`${BASE}/forecast?q=${city}&appid=${API_KEY}&units=metric`);

export const getForecastByCoords = (lat, lon) =>
  axios.get(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);