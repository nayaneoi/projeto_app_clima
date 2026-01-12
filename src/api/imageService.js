/**
 * Serviço de busca de imagens para cidades
 * Usa a API gratuita do Unsplash
 */

export const fetchCityImage = async (cityName, countryCode) => {
    try {
        // Construir query com cidade
        const query = `${cityName} landscape`;
        
        // URL da API Unsplash - não precisa validar com HEAD
        // A imagem será carregada como background-image, que não tem limitações CORS
        const imageUrl = `https://source.unsplash.com/1600x900/?${encodeURIComponent(query)}`;
        
        console.log('Image URL generated for:', cityName);
        
        return imageUrl;
    } catch (error) {
        console.error('Error generating image URL:', error);
        // Retornar imagem padrão em caso de erro
        return getDefaultImage(countryCode);
    }
};

/**
 * Imagem padrão baseada no código do país
 */
function getDefaultImage(countryCode) {
    const defaultImages = {
        'JP': 'https://source.unsplash.com/1600x900/?japan,tokyo',
        'BR': 'https://source.unsplash.com/1600x900/?brazil,rio',
        'US': 'https://source.unsplash.com/1600x900/?usa,newyork',
        'GB': 'https://source.unsplash.com/1600x900/?uk,london',
        'FR': 'https://source.unsplash.com/1600x900/?france,paris',
        'DE': 'https://source.unsplash.com/1600x900/?germany,berlin',
        'IT': 'https://source.unsplash.com/1600x900/?italy,rome',
        'ES': 'https://source.unsplash.com/1600x900/?spain,barcelona',
        'CN': 'https://source.unsplash.com/1600x900/?china,beijing',
        'IN': 'https://source.unsplash.com/1600x900/?india,delhi',
        'AU': 'https://source.unsplash.com/1600x900/?australia,sydney',
        'MX': 'https://source.unsplash.com/1600x900/?mexico,city',
        'AR': 'https://source.unsplash.com/1600x900/?argentina,buenos-aires',
    };
    
    return defaultImages[countryCode] || 'https://source.unsplash.com/1600x900/?city,landscape';
}
