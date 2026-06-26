const API_KEY = "3bbff797be1e8d7264be7594729a90ab";

const searchBTN=document.getElementById("searchBtn")
const cityInput=document.getElementById("cityInput")
const weatherCard=document.getElementById("weatherCard") 
const cityName=document.getElementById("cityName")
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windspeed");
const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const localTime = document.getElementById("localTime");
const date = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");
const countryName = document.getElementById("countryName"); 
const loading = document.getElementById("loading");    

searchBTN.addEventListener("click",function(){
    const city=cityInput.value;
    if(city==""){
        alert("Enter city name");
        return;
    }
   getWeather(city)
});
cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchBTN.click();

    }

});

async function getWeather(city) {
    loading.style.display = "block";
    try{
        
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
const response=await fetch(url);
if (!response.ok) {
    alert("City Not Found");
    return;
}
const data=await response.json();
const weather = data.weather[0].main;

const backgrounds = {
    Clear: "images/sunny.jpg",
    Clouds: "images/cloudy.jpg",
    Rain: "images/rain.jpg",
    Snow: "images/snow.jpg",
    Thunderstorm: "images/thunder.jpg",
    Mist: "images/mist.jpg",
    Haze: "images/haze.jpg",
    Drizzle: "images/drizzle.jpg"
};

if (backgrounds[weather]) {
    document.body.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${backgrounds[weather]}')`;
}
console.log(data);
weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
temperature.textContent = `${data.main.temp}°C`;
cityName.textContent = data.name;
countryName.textContent = data.sys.country;
windSpeed.textContent = `${data.wind.speed} m/s`;
description.textContent = data.weather[0].description;
humidity.textContent = `${data.main.humidity}%`;
feelsLike.textContent = `${data.main.feels_like}°C`;
pressure.textContent = `${data.main.pressure} hPa`;
visibility.textContent = `${data.visibility / 1000} km`;
const sunriseTime = new Date(data.sys.sunrise * 1000);

sunrise.textContent = sunriseTime.toLocaleTimeString();
const sunsetTime = new Date(data.sys.sunset * 1000);

sunset.textContent = sunsetTime.toLocaleTimeString();
const now = new Date();

localTime.textContent = now.toLocaleTimeString();
date.textContent = now.toLocaleDateString();
}
catch(error){
    console.log(error);
    loading.style.display = "none";
    alert("something went wrong")

}
loading.style.display = "none";
   weatherSection.style.display = "block";
 }




 