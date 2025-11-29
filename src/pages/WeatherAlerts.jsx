import React, { useState } from "react";
import { CloudRain, AlertTriangle, Sun } from "lucide-react";

const API_KEY = "46032e44c724607e171ecc8e2aee4dc3";
const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const WeatherAlerts = () => {
  const [city, setCity] = useState("Tokyo");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // ✅ FIXED — Backticks added
      const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Try a different name.");
        }
        throw new Error("Unable to fetch weather data.");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || "Failed to fetch weather.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">Weather Alerts</h2>
      <p className="text-slate-500">Check live weather conditions for any city.</p>

      {/* Search Input */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase mb-2 block">
            Enter City
          </label>

          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Tokyo, London, Delhi..."
            className="px-4 py-3.5 w-full bg-slate-50 rounded-2xl outline-none border border-slate-200 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <button
          onClick={fetchWeather}
          disabled={loading}
          className="px-6 py-3.5 bg-teal-600 text-white rounded-2xl font-bold hover:bg-teal-700 disabled:opacity-70"
        >
          {loading ? "Loading..." : "Get Weather"}
        </button>

        {/* Error */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>

      {/* Weather Result */}
      {weather && (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-slate-900">
            Weather in {weather.name}
          </h3>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
              <CloudRain className="w-6 h-6" />
            </div>

            <div>
              <p className="text-lg font-bold text-slate-900">
                {weather.main.temp}°C • {weather.weather[0].main}
              </p>
              <p className="text-slate-500 text-sm capitalize">
                {weather.weather[0].description}
              </p>
            </div>
          </div>

          {/* Weather Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm pt-4">

            <div className="p-4 bg-slate-50 rounded-xl text-center">
              <p className="font-bold text-slate-900">{weather.main.humidity}%</p>
              <p className="text-slate-500 text-xs">Humidity</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl text-center">
              <p className="font-bold text-slate-900">{weather.wind.speed} m/s</p>
              <p className="text-slate-500 text-xs">Wind Speed</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl text-center">
              <p className="font-bold text-slate-900">{weather.main.temp_min}°C</p>
              <p className="text-slate-500 text-xs">Min Temp</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl text-center">
              <p className="font-bold text-slate-900">{weather.main.temp_max}°C</p>
              <p className="text-slate-500 text-xs">Max Temp</p>
            </div>
          </div>

          {/* Sunrise & Sunset */}
          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="p-4 bg-yellow-50 rounded-xl text-center">
              <Sun className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
              <p className="font-bold text-slate-900">
                {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
              </p>
              <p className="text-slate-500 text-xs">Sunrise</p>
            </div>

            <div className="p-4 bg-orange-50 rounded-xl text-center">
              <Sun className="w-5 h-5 text-orange-600 mx-auto mb-1 rotate-180" />
              <p className="font-bold text-slate-900">
                {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
              </p>
              <p className="text-slate-500 text-xs">Sunset</p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default WeatherAlerts;
