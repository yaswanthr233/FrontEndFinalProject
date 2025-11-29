// src/pages/CrowdCalendar.jsx

import React, { useState } from "react";
import {
  MapPin,
  LocateFixed,
  Loader2,
  Info,
  ThermometerSun,
  CloudMoon,
  CalendarDays,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

// FIXED: Added your API Key here
const OPENWEATHER_KEY = "46032e44c724607e171ecc8e2aee4dc3";

// City → Hero Image Mapping
const HERO_IMAGES = {
  tokyo:
    "https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=1600",
  paris:
    "https://images.unsplash.com/photo-1508051123996-69f8caf4891b?q=80&w=1600",
  london:
    "https://images.unsplash.com/photo-1505765051196-49b0ad3bc5fb?q=80&w=1600",
  newyork:
    "https://images.unsplash.com/photo-1549237511-7e7f1f6b60d0?q=80&w=1600",
  dubai:
    "https://images.unsplash.com/photo-1505765051195-8a1f7f9e4fde?q=80&w=1600",
  vijayawada:
    "https://images.unsplash.com/photo-1535067929275-8e0f3b8f07d9?q=80&w=1600",
  hyderabad:
    "https://images.unsplash.com/photo-1541907842-f2d7f1af7f9f?q=80&w=1600",
  default:
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1600",
};

// Weather → Score
function calcWeatherScore(temp, clouds, rain) {
  let score = 10;
  score -= Math.abs(temp - 22) * 0.25;
  score -= clouds * 0.02;
  if (rain) score -= 2;
  return Math.max(0, Math.min(10, score)).toFixed(1);
}

// Weather → Crowd Estimate
function estimateCrowd(temp, clouds, rain) {
  if (rain) return { label: "Low", tone: "low" };
  if (temp <= 10) return { label: "Low", tone: "low" };
  if (temp <= 20) return { label: "Moderate", tone: "med" };
  if (temp <= 30) return { label: "High", tone: "high" };
  return { label: "Low", tone: "low" };
}

// Tone → Style (light version)
const toneToPill = (tone) => {
  if (tone === "low") return "bg-emerald-100 text-emerald-700 border-emerald-200";
  if (tone === "med") return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-rose-100 text-rose-700 border-rose-200";
};

// Default UI State
const DEFAULT_DATA = {
  city: "Tokyo",
  country: "JP",
  temp: 22,
  weatherText: "Clear Sky",
  weatherScore: "8.5",
  crowdLabel: "Moderate",
  crowdTone: "med",
  bestMonths: "Mar, Apr, Oct",
  avoid: "Golden Week",
  estPeople: 1823000,
  hero: HERO_IMAGES.tokyo,
};

// Updated: Accepting onPlanTrip prop to enable redirect
export default function CrowdCalendar({ onPlanTrip }) {
  const [query, setQuery] = useState(DEFAULT_DATA.city);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(DEFAULT_DATA);

  function heroForCity(name) {
    const key = name.toLowerCase().replace(/\s+/g, "");
    return HERO_IMAGES[key] || HERO_IMAGES.default;
  }

  // Fetch According to City
  const fetchCity = async (cityName) => {
    if (!OPENWEATHER_KEY) {
      setError("Missing OpenWeather API key.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityName
      )}&appid=${OPENWEATHER_KEY}&units=metric`;

      const res = await fetch(url);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json?.message || "Unable to load data");
      }

      const temp = Math.round(json.main.temp);
      const weatherText = json.weather?.[0]?.description ?? "---";
      const clouds = json.clouds?.all ?? 0;
      const rain = Boolean(json.rain);

      const score = calcWeatherScore(temp, clouds, rain);
      const crowd = estimateCrowd(temp, clouds, rain);
      const estPeople = Math.max(1000, Math.round((10 - Math.abs(22 - temp)) * 120000));

      setData({
        city: json.name,
        country: json.sys.country,
        temp,
        weatherText,
        weatherScore: score,
        crowdLabel: crowd.label,
        crowdTone: crowd.tone,
        bestMonths: "Mar, Apr, Oct",
        avoid: "Summer Heat",
        estPeople,
        hero: heroForCity(json.name),
      });
    } catch (err) {
      setError(err.message || "Unable to load city data.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") fetchCity(query.trim());
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return setError("Geolocation not supported");

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          // FIXED: Added backticks
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_KEY}&units=metric`;

          const res = await fetch(url);
          const json = await res.json();

          if (!res.ok) throw new Error(json?.message);

          setQuery(json.name);
          fetchCity(json.name);
        // eslint-disable-next-line no-unused-vars
        } catch (err) {
          setLoading(false);
          setError("Location fetch failed");
        }
      },
      () => {
        setLoading(false);
        setError("Location permission denied");
      }
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Crowd Calendar</h1>
          <p className="text-slate-500 mt-1">
            Search live weather & crowd levels for any destination.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <form
            onSubmit={onSubmit}
            className="flex items-center bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-full w-full md:w-[420px]"
          >
            <MapPin className="w-4 h-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city..."
              className="flex-1 ml-2 bg-transparent outline-none text-sm text-slate-700"
            />

            <button
              type="submit"
              className="ml-2 px-4 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700"
            >
              Search
            </button>
          </form>

          <button
            onClick={useMyLocation}
            className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm border border-slate-200 rounded-full hover:bg-slate-100"
          >
            <LocateFixed className="w-4 h-4 text-slate-600" />
            Use my location
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 border border-red-200 rounded-xl text-sm flex items-center gap-2">
            <Info className="w-4 h-4" />
            {error}
          </div>
        )}

        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-md bg-white">
          <div
            className="h-56 md:h-64 bg-cover bg-center"
            // FIXED: Added backticks
            style={{
              backgroundImage: `linear-gradient(0deg, rgba(255,255,255,0.4), rgba(255,255,255,0.1)), url(${data.hero})`,
            }}
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
            <div>
              <div className="inline-flex items-center px-3 py-1 bg-white/80 rounded-full text-xs border border-slate-200">
                Crowd Insights
              </div>

              <h2 className="text-3xl font-bold text-slate-900 mt-3">
                {data.city}
              </h2>

              <div className="flex flex-wrap gap-2 mt-3">
                <div
                  // FIXED: Added backticks
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${toneToPill(
                    data.crowdTone
                  )}`}
                >
                  Best Months {data.bestMonths}
                </div>

                <div className="px-3 py-1 bg-rose-100 border border-rose-200 text-rose-700 rounded-full text-xs font-semibold">
                  Avoid {data.avoid}
                </div>

                <div className="px-3 py-1 bg-blue-100 border border-blue-200 text-blue-700 rounded-full text-xs font-semibold">
                  Weather {data.weatherScore}/10
                </div>
              </div>
            </div>

            <div className="text-right text-slate-700 text-sm">
              <div className="font-semibold">{data.crowdLabel} crowd</div>
              <div className="text-slate-500">
                People in area: {data.estPeople.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">

          {/* LEFT COLUMN (8 cols) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Yearly Heatmap */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Yearly Crowd Heatmap
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Understand how busy {data.city} gets throughout the year.
                  </p>
                </div>

                <div className="flex gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-600">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full"></span> Low
                  </span>
                  <span className="flex items-center gap-1 text-amber-600">
                    <span className="w-2 h-2 bg-amber-400 rounded-full"></span> Moderate
                  </span>
                  <span className="flex items-center gap-1 text-rose-600">
                    <span className="w-2 h-2 bg-rose-400 rounded-full"></span> High
                  </span>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {[
                  { m: "Jan", l: "Low", c: "emerald" },
                  { m: "Feb", l: "Low", c: "emerald" },
                  { m: "Mar", l: "Moderate", c: "amber" },
                  { m: "Apr", l: "High", c: "rose" },
                  { m: "May", l: "High", c: "rose" },
                  { m: "Jun", l: "Moderate", c: "amber" },
                  { m: "Jul", l: "High", c: "rose" },
                  { m: "Aug", l: "High", c: "rose" },
                  { m: "Sep", l: "Moderate", c: "amber" },
                  { m: "Oct", l: "Low", c: "emerald" },
                  { m: "Nov", l: "Moderate", c: "amber" },
                  { m: "Dec", l: "Low", c: "emerald" },
                ].map((m, i) => (
                  <div
                    key={i}
                    // FIXED: Added backticks
                    className={`p-4 border rounded-xl bg-${m.c}-50 border-${m.c}-100`}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-slate-800">{m.m}</h4>
                      <span
                        // FIXED: Added backticks
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-${m.c}-100 text-${m.c}-700`}
                      >
                        {m.l}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">• Safe for most travelers</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Weekly View */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-slate-900">
                  Weekly View
                </span>
                <span className="text-[11px] text-slate-500">
                  Oct 2025
                </span>
              </div>

              <div className="flex gap-3 mt-3">
                {[
                  { l: "WK 1", c: "emerald" },
                  { l: "WK 2", c: "amber" },
                  { l: "WK 3", c: "rose" },
                  { l: "WK 4", c: "amber" },
                ].map((w, i) => (
                  <div key={i} className="flex flex-col items-center flex-1">
                    <div
                      // FIXED: Added backticks
                      className={`h-10 w-full rounded-md bg-${w.c}-200`}
                    ></div>
                    <p className="text-[11px] font-medium text-slate-500 mt-1">{w.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  AI Recommendation
                </div>
                <CalendarDays className="w-4 h-4 text-slate-400" />
              </div>

              <div className="mt-4">
                <p className="text-[11px] font-semibold text-slate-500 uppercase">Ideal dates</p>
                <p className="text-xl font-bold text-slate-900 mt-1">Oct 10 – Oct 22</p>
                <p className="text-xs text-slate-500 mt-1">
                  Perfect weather, light crowds, better hotel availability.
                </p>
              </div>

              <button 
                // FIXED: Using onPlanTrip prop to redirect
                onClick={onPlanTrip}
                className="mt-4 w-full py-2 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800"
              >
                Plan Trip With AI
              </button>
            </div>

            {/* Cost vs Crowd */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Cost vs Crowd</span>
                <Wallet className="w-4 h-4 text-slate-400" />
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Crowd Level</span>
                  <span
                    // FIXED: Added backticks
                    className={`font-semibold text-${data.crowdTone}-600`}
                  >
                    {data.crowdLabel}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Avg Flight Price</span>
                  <span className="font-semibold text-slate-900">$850 (Fair)</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400"></div>
                </div>
                <p className="text-[11px] text-slate-500 mt-2">
                  Lower crowds typically reduce hotel prices by 20–30%.
                </p>
              </div>
            </div>

          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-6">
            <Loader2 className="w-6 h-6 animate-spin text-slate-700" />
          </div>
        )}
      </div>
    </div>
  );
}