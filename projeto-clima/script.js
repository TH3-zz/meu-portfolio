// ==========================================================================
// CONFIGURAÇÕES DA API
// ==========================================================================
const apiKey = "46a46e7f90132edf7735aee7601a94d5"; // chave da OpenWeather
const apiLang = "pt_br";
const apiUnits = "metric";

// Elementos da Interface
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfo = document.getElementById("weather-info");
const loadingElement = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weather-description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");

// ==========================================================================
// BUSCAR DADOS DA API
// ==========================================================================
async function fetchWeatherData(city) {
    // Resetar interface
    weatherInfo.classList.add("hidden");
    errorMessage.classList.add("hidden");
    loadingElement.classList.remove("hidden");

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&lang=${apiLang}&units=${apiUnits}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        // Preencher informações
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        weatherDescription.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

        // Ícone
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = data.weather[0].description;

        // Exibir resultado
        loadingElement.classList.add("hidden");
        weatherInfo.classList.remove("hidden");

    } catch (error) {
        console.error(error);

        loadingElement.classList.add("hidden");
        errorMessage.classList.remove("hidden");
    }
}

// ==========================================================================
// EVENTOS
// ==========================================================================

// Clique no botão
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city !== "") {
        fetchWeatherData(city);
    }
});

// Pressionar Enter
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        const city = cityInput.value.trim();

        if (city !== "") {
            fetchWeatherData(city);
        }
    }
});