// ==========================================================================
// CONFIGURAÇÕES DA API (Coloque sua chave real abaixo)
// ==========================================================================
const apiKey = "46a46e7f90132edf7735aee7601a94d5"; // Sua chave do site OpenWeatherMap
const apiLang = "pt_br";
const apiUnits = "metric";

// Elementos da Interface
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

const cityName = document.getElementById('city-name');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

// Função Principal Assíncrona para buscar dados da API
async function fetchWeatherData(city) {
    // Resetar estados visuais antes de fazer a busca
    weatherInfo.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loadingElement.classList.remove('hidden');

    try {
        const url = `https://openweathermap.org{encodeURIComponent(city)}&appid=${apiKey}&lang=${apiLang}&units=${apiUnits}`;
        
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Cidade não localizada ou erro na API');
        }

        const data = await response.json();
        
        // 1. Preencher os textos com os dados do JSON da API (Corrigido os índices)
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = Math.round(data.main.temp);
        weatherDescription.textContent = data.weather[0].description; 
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

        // 2. Injeta a imagem oficial do ícone correspondente
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org{iconCode}@2x.png`;

        // 3. Exibir o painel de resultados na tela
        loadingElement.classList.add('hidden');
        weatherInfo.classList.remove('hidden');

    } catch (error) {
        loadingElement.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
}

// Evento de Clique no Botão Buscar
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== '') {
        fetchWeatherData(city);
    }
});

// Evento de apertar a tecla "Enter" no teclado
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city !== '') {
            fetchWeatherData(city);
        }
    }
});
