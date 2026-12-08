export function renderWeather(weather){
const city = document.querySelector("#weather-city")
const temperature = document.querySelector("#temp")
const windd = document.querySelector("#wind")
const raiin = document.querySelector("#weather-rain")
city.textContent=weather.location
temperature.textContent=weather.current.temperature
windd.textContent=Math.ceil(weather.current.wind.speed * 3) + " km/h" 
raiin.textContent= weather.current.precipitation.total + " mm"
}


