
import './App.css'

import React, { useState } from "react";

function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  async function findWeather() {
    try {
      setError("");
      setWeather(null);

      const res = await fetch(`
        https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=94a62e695a639702143d14bad0ae4819&units=metric`
      );

      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found 😔");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Error fetching data.");
      console.error(err);
    }
  }

  return (
    <div
      style={{
       backgroundImage: `url("https://static.vecteezy.com/system/resources/previews/007/773/672/non_2x/beautiful-blue-and-golden-sky-and-clouds-abstract-background-yellow-orange-clouds-on-sunset-sky-warm-weather-background-art-picture-of-sky-at-sunset-sunset-and-fluffy-clouds-for-inspiration-free-photo.jpg")`,
        width: "100%",
        height: "100vh",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        color: "white",
        textAlign: "center",
        paddingTop: "50px",
      }}
    >
      <h1>Weather App</h1>

      <div className="container d-flex justify-content-center align-items-center gap-2 my-4">
        <input
          type="text"
          className="form-control w-25"
          placeholder="Enter city name"
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && findWeather()}
        />
        <button className="btn btn-primary" onClick={findWeather}>
          Submit
        </button>
      </div>

      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {weather && (
        <div className="d-flex justify-content-center align-items-center mt-4">
          <div
            className="text-light w-50"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(10px)",
              borderRadius: "20px",
              padding: "20px",
            }}
          >
            <h2>{weather.name}</h2>
            <h3>{weather.weather[0].description.toUpperCase()}</h3>
            <p>🌡 Temperature: {weather.main.temp} °C</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;