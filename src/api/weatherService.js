export const fetchWeatherData = async (city) => {
    try {
        // Primeiro, obtém as coordenadas da cidade
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
        console.log('Fetching geo data from:', geoUrl);
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();
        console.log('Geo response:', geoData);

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found');
        }

        // Pegar o primeiro resultado
        const result = geoData.results[0];
        const { latitude, longitude, timezone, name, country, country_code } = result;
        
        console.log(`Found city: ${name}, country: ${country}`);

        // Agora obtém os dados meteorológicos com as coordenadas
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&hourly=temperature_2m,relativehumidity_2m,apparent_temperature,precipitation`;
        console.log('Fetching weather data...');
        const weatherResponse = await fetch(weatherUrl);
        console.log('Weather response status:', weatherResponse.status);
        
        if (!weatherResponse.ok) {
            const errorData = await weatherResponse.text();
            console.error('Weather API error response:', errorData);
            throw new Error(`Weather API error: ${weatherResponse.status}`);
        }
        
        const data = await weatherResponse.json();
        console.log('Weather data received successfully');
        
        return { ...data, city: name, country };
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
};