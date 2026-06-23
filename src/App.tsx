import { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  Wind,
  Droplets,
  Thermometer,
  MapPin,
  Eye,
} from "lucide-react";

const API_KEY = "38e7ee3438f018e94a8a3a7b7e45f381";

interface WeatherData {
  name: string;
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  visibility: number;
}

export default function App() {
  const [city, setCity] = useState("Hyderabad");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async (cityName: string) => {
    try {
      setLoading(true);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );

      setWeather(response.data);
    } catch (error) {
      alert("City not found");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather("Hyderabad");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white/15 backdrop-blur-xl border border-white/20 shadow-2xl p-6 text-white">

        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Weather App
        </h1>

        {/* Search */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeather(city)}
            className="flex-1 px-4 py-3 rounded-xl text-black outline-none"
          />

          <button
            onClick={() => getWeather(city)}
            className="bg-white text-blue-600 px-4 rounded-xl hover:scale-105 transition"
          >
            <Search size={20} />
          </button>
        </div>

        {loading && (
          <div className="text-center py-10">
            Loading weather...
          </div>
        )}

        {!loading && weather && (
          <>
            {/* Main Weather */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <MapPin size={18} />
                <span className="text-lg">{weather.name}</span>
              </div>

              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                alt="weather"
                className="mx-auto w-28 h-28"
              />

              <h2 className="text-6xl font-bold">
                {Math.round(weather.main.temp)}°
              </h2>

              <p className="capitalize text-lg mt-2">
                {weather.weather[0].description}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <Thermometer size={18} />
                  <span>Feels Like</span>
                </div>
                <p className="text-2xl font-bold mt-2">
                  {Math.round(weather.main.feels_like)}°
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <Droplets size={18} />
                  <span>Humidity</span>
                </div>
                <p className="text-2xl font-bold mt-2">
                  {weather.main.humidity}%
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <Wind size={18} />
                  <span>Wind</span>
                </div>
                <p className="text-2xl font-bold mt-2">
                  {weather.wind.speed} m/s
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <Eye size={18} />
                  <span>Visibility</span>
                </div>
                <p className="text-2xl font-bold mt-2">
                  {(weather.visibility / 1000).toFixed(1)} km
                </p>
              </div>
            </div>

            {/* Pressure */}
            <div className="bg-white/10 rounded-2xl p-4 mt-4 text-center">
              <p className="text-sm opacity-80">Pressure</p>
              <p className="text-2xl font-bold">
                {weather.main.pressure} hPa
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}