import  React from "react";

const CurrentWeather = () => {

  if (!data) return <p>Loading weather...</p>;

  return (
     <div className='current-weather'>
        <p><strong>Location:</strong> {weatherData.location}</p>
        <p><strong>Temperature:</strong> {weatherData.temprature}°C</p>
        <p><strong>Humidity:</strong> {weatherData.humidity}%</p>
        <p><strong>Wind Speed:</strong> {weatherData.windSpeed} km/h</p>
        </div>
  )
}

export default CurrentWeather