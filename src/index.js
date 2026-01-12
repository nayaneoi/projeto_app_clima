import { fetchWeatherData } from './api/weatherService.js';
import { renderWeather, renderError } from './ui/display.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('weather-form');
    const cityInput = document.getElementById('city-input');

    // Validar entrada: apenas letras, espaços e caracteres especiais (hífen, apóstrofo)
    cityInput.addEventListener('input', (event) => {
        // Remove números e caracteres especiais
        event.target.value = event.target.value.replace(/[0-9]/g, '');
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const city = cityInput.value.trim();

        if (city) {
            try {
                const weatherData = await fetchWeatherData(city);
                console.log('Dados recebidos:', weatherData);
                renderWeather(weatherData);
            } catch (error) {
                console.error('Erro completo:', error);
                if (error.message.includes('not found')) {
                    renderError('Cidade não encontrada. Verifique o nome e tente novamente.');
                } else if (error.message.includes('Network')) {
                    renderError('Erro de conexão. Verifique sua internet e tente novamente.');
                } else {
                    renderError('Erro: ' + error.message);
                }
            }
        }
    });
});