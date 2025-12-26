import React, { useState } from "react";
import './App.css'
function App() {
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [windSpeed, setWindSpeed] = useState("");
  const [prediction, setPrediction] = useState("");

  const handlePredict = async () => {
    if (!temperature || !humidity || !windSpeed) {
      alert("Please enter all fields!");
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/predict?temperature=${temperature}&humidity=${humidity}&wind_speed=${windSpeed}`
      );
      const data = await response.json();
      setPrediction(data.prediction);
    } catch (error) {
      console.log(error);
      alert("Backend not running!");
    }
  };

  return (
    <div className="container">
      <h1>Weather Prediction App</h1>

      <div className="input-box">
        <label>Temperature (°C)</label>
        <input
          type="number"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Humidity (%)</label>
        <input
          type="number"
          value={humidity}
          onChange={(e) => setHumidity(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Wind Speed (km/h)</label>
        <input
          type="number"
          value={windSpeed}
          onChange={(e) => setWindSpeed(e.target.value)}
        />
      </div>

      <button onClick={handlePredict}>Predict Weather</button>

      {prediction && (
        <div className="result">
          <h2>Prediction: {prediction}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
