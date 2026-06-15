import React from "react";
import useWeather from "../hooks/useWeather";

const WeatherDisplay = ({ history }) => {
  const { data, loading, error } = useWeather();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      {/* LEFT COLUMN: City Information Panel */}
      <div className="border border-slate-300 rounded-lg bg-white overflow-hidden shadow-sm">
        <div className="bg-sky-100/70 border-b border-slate-300 px-4 py-3 text-sm font-medium text-slate-700">
          City Information
        </div>

        <div className="p-6 min-h-[300px] flex flex-col justify-center">
          {loading && (
            <p className="text-center text-slate-500 animate-pulse">
              Loading data...
            </p>
          )}

          {error && (
            <p className="text-center text-red-600 font-medium">
              Error: {error}
            </p>
          )}

          {!loading && !error && !data && (
            <p className="text-center text-slate-400">
              Please search for a city to display weather data.
            </p>
          )}

          {!loading && !error && data && (
            <div className="space-y-8">
              {/* Header Info */}
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl text-slate-400">☁️</span>
                  <h2 className="text-5xl font-bold text-slate-800">
                    {data.name}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-mono mt-1">
                  Lat/Long: {data.coord?.lat},{data.coord?.lon}
                </p>
              </div>

              {/* Data Field Grid matching wireframe row items */}
              <div className="grid grid-cols-3 gap-y-6 gap-x-2 text-center border-t border-slate-100 pt-6">
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Temperature (F)
                  </p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {Math.round(data.main?.temp)}F
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Pressure</p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {data.main?.pressure}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Humidity</p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {data.main?.humidity}%
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Lowest Temp (F)
                  </p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {Math.round(data.main?.temp_min)}F
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Highest Temp (F)
                  </p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {Math.round(data.main?.temp_max)}F
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Wind Speed</p>
                  <p className="text-lg font-bold text-green-700 mt-1">
                    {data.wind?.speed}mph
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Search History Panel */}
      <div className="border border-slate-300 rounded-lg bg-white overflow-hidden shadow-sm">
        <div className="bg-sky-100/70 border-b border-slate-300 px-4 py-3 text-sm font-medium text-slate-700">
          Search History
        </div>

        <div className="p-4 divide-y divide-slate-200 max-h-[365px] overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-sm text-slate-400 p-2 text-center">
              No search history yet.
            </p>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2.5 px-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span className="font-medium text-slate-800">{item.name}</span>
                <span className="text-xs text-slate-500 text-right whitespace-pre-line font-mono">
                  {item.time}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
