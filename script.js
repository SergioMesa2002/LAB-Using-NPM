

const apiKey = 'QPB2R3KpAJJ1obix4sa6RQ4nOSakw7nx027ECkyx';  // Tu clave API
const apiUrl = 'https://api.nasa.gov/planetary/apod';

// Obtener la APOD del día actual
async function getApod(date = null) {
    try {
        let url = apiUrl;
        if (date) {
            url += `?api_key=${apiKey}&date=${date}`;
        } else {
            url += `?api_key=${apiKey}`;
        }

        const response = await axios.get(url);
        const data = response.data;

        document.getElementById('apod-title').textContent = data.title;
        document.getElementById('apod-date').textContent = data.date;
        document.getElementById('apod-explanation').textContent = data.explanation;
        
        if (data.media_type === 'image') {
            document.getElementById('apod-image').src = data.url;
            document.getElementById('apod-image').style.display = 'block';
        } else {
            document.getElementById('apod-image').src = '';
            const video = document.createElement('iframe');
            video.src = data.url;
            video.width = "560";
            video.height = "315";
            document.getElementById('apod-container').appendChild(video);
        }
    } catch (error) {
        console.error('Error fetching APOD:', error);
    }
}

// Guardar la APOD en favoritos
function saveFavorite() {
    const apodData = {
        title: document.getElementById('apod-title').textContent,
        date: document.getElementById('apod-date').textContent,
        imageUrl: document.getElementById('apod-image').src,
        explanation: document.getElementById('apod-explanation').textContent
    };

    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites.push(apodData);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    loadFavorites();
}

// Cargar los favoritos
function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoritesContainer = document.getElementById('favorites-container');
    favoritesContainer.innerHTML = '';

    favorites.forEach(favorite => {
        const favoriteElement = document.createElement('div');
        favoriteElement.classList.add('favorite-item');
        favoriteElement.innerHTML = `
            <h3>${favorite.title}</h3>
            <img src="${favorite.imageUrl}" alt="${favorite.title}" />
            <button onclick="loadFavorite('${favorite.date}')">Ver</button>
        `;
        favoritesContainer.appendChild(favoriteElement);
    });
}

// Cargar un favorito específico
function loadFavorite(date) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favorite = favorites.find(fav => fav.date === date);
    if (favorite) {
        document.getElementById('apod-title').textContent = favorite.title;
        document.getElementById('apod-date').textContent = favorite.date;
        document.getElementById('apod-explanation').textContent = favorite.explanation;
        document.getElementById('apod-image').src = favorite.imageUrl;
    }
}

// Evento de búsqueda por fecha
document.getElementById('search-date').addEventListener('click', () => {
    const date = document.getElementById('date-picker').value;
    if (date) {
        getApod(date);
    } else {
        alert('Por favor, ingresa una fecha válida.');
    }
});

// Evento de guardar favorito
document.getElementById('save-favorite').addEventListener('click', saveFavorite);

// Cargar la APOD del día
getApod();

// Cargar los favoritos al iniciar
loadFavorites();
