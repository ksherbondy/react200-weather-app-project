import { useState } from "react";
import WeatherDisplay from "./components/WeatherDisplay";
import useWeather from "./hooks/useWeather";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [history, setHistory] = useState([]);
  const { fetchWeather } = useWeather();

  const predefinedCities = [
    "San Diego",
    "New York",
    "Washington D.C.",
    "London",
    "Tokyo",
  ];

  const executeSearch = (cityName) => {
    if (!cityName.trim()) return;

    // Call the API hook
    fetchWeather(cityName.trim());

    // Add to history with a live timestamp
    const now = new Date();
    const timestamp = `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}/${now.getFullYear()}\n${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    setHistory((prev) => [...prev, { name: cityName.trim(), time: timestamp }]);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    executeSearch(city);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8 font-sans antialiased text-slate-800">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Jumbotron Header */}
        <header className="bg-slate-200 border border-slate-300 rounded-lg p-8 shadow-sm">
          <h1 className="text-5xl font-light text-slate-800 tracking-tight">
            Weather App
          </h1>
          <p className="text-lg text-slate-600 mt-4 font-normal">
            Always know if you'll need an umbrella!
          </p>
        </header>

        {/* Predefined Quick Tabs */}
        <div className="flex flex-wrap gap-1">
          {predefinedCities.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCity(item);
                executeSearch(item);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-t-md border border-b-0 border-slate-300 transition-colors ${
                city.toLowerCase() === item.toLowerCase()
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Form Input Bar */}
        <form
          onSubmit={handleFormSubmit}
          className="flex border border-slate-300 rounded bg-white shadow-sm overflow-hidden"
        >
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city..."
            className="flex-1 px-4 py-2.5 focus:outline-none text-slate-700 font-normal"
          />
          <button
            type="submit"
            className="px-6 py-2.5 border-l border-slate-300 bg-white text-slate-700 hover:bg-slate-50 font-medium transition-colors"
          >
            Go!
          </button>
        </form>

        {/* Two-Column Grid Component Container */}
        <WeatherDisplay history={history} />
      </div>
    </div>
  );
}

export default App;
