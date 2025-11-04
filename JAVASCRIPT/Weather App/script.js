const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

const api_key = "b6907d289e10d714a6e88b30761fae22";
 // your key

async function fetchWeather(url) {
    const response = await fetch(url);
    return await response.json();
}

async function checkWeather(city) {
    try {
        // First try with India
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
        let weather_data = await fetchWeather(url);

        // If not found, try globally
        if (weather_data.cod !== 200) {
            url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
            weather_data = await fetchWeather(url);
        }

        if (weather_data.cod !== 200) {
            location_not_found.style.display = "flex";
            weather_body.style.display = "none";
            return;
        }

        // Show results
        location_not_found.style.display = "none";
        weather_body.style.display = "flex";

        temperature.innerHTML = `${Math.round(weather_data.main.temp)} <sup>°C</sup>`;
        description.innerHTML = weather_data.weather[0].description;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${Math.round(weather_data.wind.speed * 3.6)} Km/H`;

        // Change weather icon
        switch(weather_data.weather[0].main) {
            case 'Clouds': weather_img.src = "./assets/cloud.png"; break;
            case 'Clear': weather_img.src = "./assets/clear.png"; break;
            case 'Rain': case 'Drizzle': case 'Thunderstorm':
                weather_img.src = "./assets/rain.png"; break;
            case 'Mist': case 'Haze': case 'Smoke':
                weather_img.src = "./assets/mist.png"; break;
            case 'Snow': weather_img.src = "./assets/snow.png"; break;
            default: weather_img.src = "./assets/cloud.png";
        }
    } catch (error) {
        console.error("Error fetching weather:", error);
        location_not_found.style.display = "flex";
        weather_body.style.display = "none";
    }
}

searchBtn.addEventListener('click', () => checkWeather(inputBox.value.trim()));
inputBox.addEventListener('keypress', (event) => {
    if (event.key === "Enter") checkWeather(inputBox.value.trim());
});
