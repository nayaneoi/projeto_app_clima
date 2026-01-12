export function renderError(message) {
    const weatherContainer = document.getElementById('weather-display');
    weatherContainer.innerHTML = `
        <div class="error-message">
            <p>${message}</p>
        </div>
    `;
}

export function renderWeather(data) {
    const weatherContainer = document.getElementById('weather-display');
    weatherContainer.innerHTML = '';

    try {
        if (!data || !data.current_weather) {
            throw new Error('Dados de clima não disponíveis');
        }

        const current = data.current_weather;
        const daily = data.daily;
        const hourly = data.hourly;
        const city = data.city || 'Unknown';
        const country = data.country || '';

        // Validar dados obrigatórios
        if (current.temperature === undefined) {
            throw new Error('Temperatura não disponível');
        }

        // Informações atuais
        const currentTemp = current.temperature;
        const currentWind = current.wind_speed || 0;
        const weatherCode = current.weathercode || 0;
        const weatherDesc = getWeatherDescription(weatherCode);

        // Dados do horário atual (primeiro índice do hourly) - com validação
        const feelsLike = hourly?.apparent_temperature?.[0] || currentTemp;
        const humidity = hourly?.relativehumidity_2m?.[0] || 0;
        const precipitation = hourly?.precipitation?.[0] || 0;

        // Dia da semana
        const dayName = getDayName(new Date());

        // Adicionar classe de temperatura ao body
        const tempClass = getTempClass(currentTemp);
        document.body.className = tempClass;

        // HTML da seção atual
        let html = `
            <div class="weather-header">
                <h2>${city}, ${country}</h2>
                <p class="day-name">${dayName}</p>
            </div>

            <div class="current-weather">
                <div class="main-temp">
                    <span class="temp">${Math.round(currentTemp)}°C</span>
                    <span class="condition">${weatherDesc}</span>
                </div>
                <div class="details-grid">
                    <div class="detail-item">
                        <span class="label">🌡️ Sensação Térmica</span>
                        <span class="value">${Math.round(feelsLike)}°C</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">💧 Umidade</span>
                        <span class="value">${humidity}%</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">💨 Vento</span>
                        <span class="value">${Math.round(currentWind)} km/h</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">🌧️ Chuva</span>
                        <span class="value">${precipitation || 0} mm</span>
                    </div>
                </div>
            </div>

            <div class="forecast-section">
                <h3>Previsão para os próximos 7 dias</h3>
                <div class="forecast-grid">
        `;

        // Adicionar previsão dos próximos 7 dias
        if (daily && daily.temperature_2m_max) {
            for (let i = 0; i < Math.min(7, daily.temperature_2m_max.length); i++) {
                const date = new Date();
                date.setDate(date.getDate() + i);
                const dayShort = getDayName(date, true);
                const maxTemp = daily.temperature_2m_max[i];
                const minTemp = daily.temperature_2m_min[i];
                const rain = daily.precipitation_sum[i] || 0;
                const code = daily.weathercode[i];
                const desc = getWeatherDescription(code);

                html += `
                    <div class="forecast-day">
                        <p class="day">${dayShort}</p>
                        <p class="date">${date.toLocaleDateString('pt-BR', { month: 'numeric', day: 'numeric' })}</p>
                        <p class="condition-small">${desc}</p>
                        <div class="temps">
                            <span class="max">Max: ${Math.round(maxTemp)}°C</span>
                            <span class="min">Min: ${Math.round(minTemp)}°C</span>
                        </div>
                        <p class="rain">💧 ${rain} mm</p>
                    </div>
                `;
            }
        }

        html += `
                </div>
            </div>
        `;

        weatherContainer.innerHTML = html;
    } catch (error) {
        console.error('Erro ao renderizar clima:', error);
        weatherContainer.innerHTML = `<p style="color: red; padding: 20px;">Erro ao exibir dados: ${error.message}</p>`;
        throw error;
    }
}

function getDayName(date, shortFormat = false) {
    const days = shortFormat 
        ? ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab']
        : ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    return days[date.getDay()];
}

function getWeatherDescription(code) {
    const descriptions = {
        0: '☀️ Céu limpo',
        1: '🌤️ Principalmente claro',
        2: '⛅ Parcialmente nublado',
        3: '☁️ Nublado',
        45: '🌫️ Neblina',
        48: '🌫️ Neblina com congelamento',
        51: '💧 Garoa leve',
        53: '💧 Garoa moderada',
        55: '💧 Garoa pesada',
        61: '🌧️ Chuva leve',
        63: '🌧️ Chuva moderada',
        65: '🌧️ Chuva pesada',
        71: '❄️ Neve leve',
        73: '❄️ Neve moderada',
        75: '❄️ Neve pesada',
        80: '🌧️ Pancadas leves',
        81: '🌧️ Pancadas moderadas',
        82: '🌧️ Pancadas pesadas',
        95: '⚡ Trovoada',
        96: '⚡ Trovoada com granizo',
        99: '⚡ Trovoada com granizo pesado'
    };
    return descriptions[code] || 'Condição desconhecida';
}

function formatTemperature(temp) {
    return `${Math.round(temp)}°C`;
}

function getTempClass(temp) {
    if (temp > 30) {
        return 'temp-very-hot';
    } else if (temp > 25) {
        return 'temp-hot';
    } else if (temp > 18) {
        return 'temp-warm';
    } else if (temp > 10) {
        return 'temp-cool';
    } else {
        return 'temp-cold';
    }
}
