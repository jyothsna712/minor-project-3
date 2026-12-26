
// Selecting HTML Elements

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherResult = document.getElementById("weatherResult");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const updatedTime = document.getElementById("updatedTime");


// Weather Code Information

const weatherConditions = {

    0: ["Clear Sky", "☀️"],
    1: ["Mainly Clear", "🌤️"],
    2: ["Partly Cloudy", "⛅"],
    3: ["Overcast", "☁️"],

    45: ["Fog", "🌫️"],
    48: ["Rime Fog", "🌫️"],

    51: ["Light Drizzle", "🌦️"],
    53: ["Moderate Drizzle", "🌧️"],
    55: ["Dense Drizzle", "🌧️"],

    61: ["Slight Rain", "🌧️"],
    63: ["Moderate Rain", "🌧️"],
    65: ["Heavy Rain", "🌧️"],

    71: ["Slight Snow", "🌨️"],
    73: ["Moderate Snow", "❄️"],
    75: ["Heavy Snow", "❄️"],

    80: ["Rain Showers", "🌦️"],
    81: ["Moderate Showers", "🌧️"],
    82: ["Heavy Showers", "⛈️"],

    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with Hail", "⛈️"],
    99: ["Severe Thunderstorm with Hail", "⛈️"]

};


// Fetch City Coordinates

async function getCityCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to search for this city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please enter a valid city name.");
    }

    return data.results[0];

}


// Fetch Weather Information

async function getWeather(latitude, longitude) {

    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch weather information.");
    }

    const data = await response.json();

    if (!data.current) {
        throw new Error("Weather information is unavailable.");
    }

    return data;

}


// Display Weather Information

function displayWeather(location, data) {

    const current = data.current;

    const weatherCode = current.weather_code;

    const weatherInfo = weatherConditions[weatherCode] ||
        ["Unknown Condition", "🌡️"];

    // Display Location

    cityName.textContent = location.name;

    countryName.textContent =
        [location.admin1, location.country]
            .filter(Boolean)
            .join(", ");

    // Display Temperature

    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;

    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    // Display Weather Condition

    condition.textContent = weatherInfo[0];

    weatherIcon.textContent = weatherInfo[1];

    // Display Humidity and Wind Speed

    humidity.textContent =
        `${current.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${current.wind_speed_10m} km/h`;

    // Display Update Time

    updatedTime.textContent =
        `Last updated: ${current.time.replace("T", " ")} (${data.timezone})`;

    // Show Weather Card

    weatherResult.classList.remove("hidden");

}


// Search Weather

async function searchWeather(city) {

    // Clear Previous Messages

    errorMessage.classList.add("hidden");

    weatherResult.classList.add("hidden");

    loading.classList.remove("hidden");

    searchBtn.disabled = true;

    try {

        // Step 1: Get City Coordinates

        const location = await getCityCoordinates(city);

        // Step 2: Get Weather Information

        const weatherData = await getWeather(
            location.latitude,
            location.longitude
        );

        // Step 3: Display Weather

        displayWeather(location, weatherData);

    }

    catch (error) {

        errorMessage.textContent = error.message;

        errorMessage.classList.remove("hidden");

    }

    finally {

        loading.classList.add("hidden");

        searchBtn.disabled = false;

    }

}


// Handle Form Submission

searchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {

        errorMessage.textContent = "Please enter a city name.";

        errorMessage.classList.remove("hidden");

        weatherResult.classList.add("hidden");

        return;

    }

    searchWeather(city);

});


// Load Default City

searchWeather("Hyderabad");
