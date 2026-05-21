import React, { useEffect, useRef, useState } from 'react'
import search_icon from '../assets/search.png'
import sunny_icon from '../assets/sunny.png'
import cloudy_icon from '../assets/cloudy.png'
import drizzling_icon from '../assets/drizzling.png'
import rain_icon from '../assets/rain.png'
import snowing_icon from '../assets/snowing.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind.png'

const Weather = () => {

  const inputRef = useRef();

  const [weatherData, setWeatherData] = useState({
    humidity: 0,
    windSpeed: 0,
    temperature: 0,
    location: "",
    icon: sunny_icon
  });

  const allIcons = {
    "01d": sunny_icon,
    "01n": sunny_icon,
    "02d": cloudy_icon,
    "02n": cloudy_icon,
    "03d": cloudy_icon,
    "03n": cloudy_icon,
    "04d": drizzling_icon,
    "04n": drizzling_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snowing_icon,
    "13n": snowing_icon,
  }

  const search = async (city) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(url);
      console.log(response);
      console.log(data);

      const icon = allIcons[data.weather[0].icon] || sunny_icon;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.round(data.main.temp),
        location: data.name,
        icon: icon
      })
    }
    catch (error) {
      console.error("Error fetching weather data:", error);
    }
  }


  useEffect(() => {
    search("Kathmandu");
  }, [])

  return (
    <div className='weather flex justify-center items-center min-h-screen '>
      <div className="w-80 p-6 search-bar bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-xl shadow-purple-300">
        <div className="w-64 search flex justify-between items-center mx-auto">
          <input ref={inputRef} className='border h-10 p-3 bg-transparent rounded-3xl outline-none text-white' onKeyDown={(e) => { if (e.key === "Enter") search(inputRef.current.value) }} type="text" placeholder='Search city...' />
          <div onClick={() => search(inputRef.current.value)} className="icon h-10 w-10 cursor-pointer bg-white flex justify-center items-center rounded-full">
            <img onClick={() => search(inputRef.current.value)} className='h-5 w-5 cursor-pointer' src={search_icon} alt="search_icon" />
          </div>
        </div>

        <div className=" p-5 flex flex-col items-center">
          <img className='h-24 w-24' src={weatherData.icon} alt="weather" />
          <div className="temp text-5xl text-white">{weatherData.temperature}°C</div>
          <div className="city text-xl text-white">{weatherData.location}</div>

          <div className="weatherdata">
            <div className="col mt-5 w-56 flex justify-between text-white">
              <div className="wind flex flex-col items-center">
                <img className='h-10' src={wind_icon} alt="" />
                <p>{weatherData.windSpeed} km/hr</p>
                <span>Wind Speed</span>
              </div>

              <div className='humidity flex flex-col items-center'>
                <img className='h-10' src={humidity_icon} alt="" />
                <p>{weatherData.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weather