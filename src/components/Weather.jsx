import React, { useEffect, useState, useRef } from 'react'
import './Weather.css'
import search_icon from '../assets/search_icon.png'
import sun_icon from '../assets/sun_icon.png'
import humidity_icon from '../assets/humidity_icon.png'
import rain_snow_icon from '../assets/rain_snow_icon.png'
import wind_icon from '../assets/wind_icon.png'
import rain_sunny_icon from '../assets/rain_sunny_icon.png'
import sunny_icon from '../assets/sunny_icon.png'
import snow_icon from '../assets/snow_icon.png'


const Weather = () => {

  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(true);
  const allIcons = {
    "01d":sun_icon,
    "01n":sun_icon,
    "02d":sunny_icon,
    "02n":sunny_icon,
    "03d":sunny_icon,
    "03n":sunny_icon,
    "04d":rain_snow_icon,
    "04n":rain_snow_icon,
    "09d":rain_sunny_icon,
    "09n":rain_sunny_icon,
    "10d":rain_sunny_icon,
    "10n":rain_sunny_icon,
    "13d":snow_icon,
    "13n":snow_icon
  }

  const  search = async (city)=>{
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);

      const icon = allIcons[data.weather[0].icon] || sun_icon;
      setWeatherData({
        temprature: Math.floor(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        location: data.name,
        icon: icon
      })
    }
    catch (error){
    }
  } 
  useEffect(()=>{
    search("New York")
  },[])


  return (
    <div className='weather'>
    <div className='search-bar'>
        <input ref = {inputRef} type='text' placeholder='Search City'/>
        <img src= {search_icon} alt='' onClick={()=>search(inputRef.current.value)}/>
    </div>
    <img src={weatherData.icon} alt='' className='weather-icons'/>
    <p className='temprature'>{weatherData.temprature}°C</p>
    <p className='city'>{weatherData.location}</p>
    <div className="weather-data">
      <div className="column">
        <img src={humidity_icon} alt=''/>
        <div>
          <p>{weatherData.humidity} %</p>
          <span>Humidity</span>
        </div>
        <div className='column'>
          <img src={wind_icon} alt=''/>
        <div>
          <p>{weatherData.windSpeed}km/h</p>
          <span>Wind Speed</span>
        </div>
        </div>
      </div>
    </div>
     </div>
   
  )
}

export default Weather