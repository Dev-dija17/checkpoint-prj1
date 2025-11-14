// Données des films (simulation d'une API)
const moviesData = [
    {
        id: 1,
        title: "The Matrix",
        year: 1999,
        genre: "Sci-Fi",
        rating: 8.7,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=The+Matrix"
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        genre: "Thriller",
        rating: 8.8,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Inception"
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        rating: 8.6,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Interstellar"
    },
    {
        id: 4,
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        rating: 9.0,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Dark+Knight"
    },
    {
        id: 5,
        title: "Pulp Fiction",
        year: 1994,
        genre: "Crime",
        rating: 8.9,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Pulp+Fiction"
    },
    {
        id: 6,
        title: "The Godfather",
        year: 1972,
        genre: "Crime",
        rating: 9.2,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=The+Godfather"
    },
    {
        id: 7,
        title: "Forrest Gump",
        year: 1994,
        genre: "Drama",
        rating: 8.8,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Forrest+Gump"
    },
    {
        id: 8,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        rating: 9.3,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Shawshank"
    },
    {
        id: 9,
        title: "Titanic",
        year: 1997,
        genre: "Romance",
        rating: 7.8,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Titanic"
    },
    {
        id: 10,
        title: "Avatar",
        year: 2009,
        genre: "Sci-Fi",
        rating: 7.8,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Avatar"
    },
    {
        id: 11,
        title: "Gladiator",
        year: 2000,
        genre: "Action",
        rating: 8.5,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Gladiator"
    },
    {
        id: 12,
        title: "The Lion King",
        year: 1994,
        genre: "Animation",
        rating: 8.5,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Lion+King"
    },
    {
        id: 13,
        title: "Jurassic Park",
        year: 1993,
        genre: "Adventure",
        rating: 8.1,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Jurassic+Park"
    },
    {
        id: 14,
        title: "The Avengers",
        year: 2012,
        genre: "Action",
        rating: 8.0,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Avengers"
    },
    {
        id: 15,
        title: "Casablanca",
        year: 1942,
        genre: "Romance",
        rating: 8.5,
        poster: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Casablanca"
    }
];

// DOM elements
const movieContainer = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.getElementById('filterButtons');

// Get unique genres from movies data
const genres = [...new Set(moviesData.map(movie => movie.genre))];

// Create genre filter buttons
function createGenreButtons() {
    filterButtons.innerHTML = '<button class="filter-btn active" data-genre="all">Tous</button>';

    genres.forEach(genre => {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.setAttribute('data-genre', genre);
        button.textContent = genre;
        filterButtons.appendChild(button);
    });
}

// Display movies
function displayMovies(movies) {
    movieContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year}</p>
                <div class="movie-genres">
                    <span class="genre-tag">${movie.genre}</span>
                </div>
                <div class="movie-rating">
                    <span class="rating-stars">⭐</span>
                    <span class="rating-value">${movie.rating}/10</span>
                </div>
            </div>
        `;
        movieContainer.appendChild(movieCard);
    });
}

// Filter movies by search term and genre
function filterMovies(selectedGenre = 'all') {
    const searchTerm = searchInput.value.toLowerCase();

    let filteredMovies = moviesData.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });

    displayMovies(filteredMovies);
}

// Handle genre filter clicks
function handleGenreFilter(event) {
    if (event.target.classList.contains('filter-btn')) {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        event.target.classList.add('active');

        // Filter movies by selected genre
        const selectedGenre = event.target.getAttribute('data-genre');
        filterMovies(selectedGenre);
    }
}

// Event listeners
searchInput.addEventListener('input', () => {
    const activeGenre = document.querySelector('.filter-btn.active').getAttribute('data-genre');
    filterMovies(activeGenre);
});

filterButtons.addEventListener('click', handleGenreFilter);

// Initialize the app
createGenreButtons();
displayMovies(moviesData);