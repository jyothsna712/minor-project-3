
// ======================================
// 1. API CONFIGURATION
// ======================================

const API_KEY = "http://www.omdbapi.com/?i=tt3896198&apikey=56c18a8d";

const BASE_URL = "http://www.omdbapi.com/?i=tt3896198";

// ======================================
// 2. SELECT HTML ELEMENTS
// ======================================

const searchForm = document.getElementById("searchForm");

const movieInput = document.getElementById("movieInput");

const searchBtn = document.getElementById("searchBtn");

const movieResults = document.getElementById("movieResults");

const loading = document.getElementById("loading");

const errorMessage = document.getElementById("errorMessage");

const movieModal = document.getElementById("movieModal");

const movieDetails = document.getElementById("movieDetails");

const closeModal = document.getElementById("closeModal");

// ======================================
// 3. SEARCH MOVIES
// ======================================

async function searchMovies(searchTerm) {

    movieResults.innerHTML = "";

    errorMessage.classList.add("hidden");

    movieModal.classList.add("hidden");

    loading.classList.remove("hidden");

    searchBtn.disabled = true;

    try {

        const url =
            `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Unable to connect to movie database.");

        }

        const data = await response.json();

        if (data.Response === "False") {

            throw new Error(data.Error || "No movies found.");

        }

        displayMovies(data.Search);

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

// ======================================
// 4. DISPLAY MOVIES
// ======================================

function displayMovies(movies) {

    movieResults.innerHTML = "";

    movies.forEach(movie => {

        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450/20202a/ffffff?text=No+Poster";

        const movieCard = document.createElement("article");

        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `

            <img
                src="${poster}"
                alt="${movie.Title} poster"
                loading="lazy"
            >

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>Release Year: ${movie.Year}</p>

                <p>Type: ${movie.Type}</p>

                <button
                    class="details-btn"
                    data-id="${movie.imdbID}"
                >
                    View Details
                </button>

            </div>

        `;

        movieResults.appendChild(movieCard);

    });

}

// ======================================
// 5. FETCH MOVIE DETAILS
// ======================================

async function getMovieDetails(movieID) {

    movieModal.classList.remove("hidden");

    movieDetails.innerHTML = "<p>Loading movie details...</p>";

    try {

        const url =
            `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(movieID)}&plot=full`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Unable to fetch movie details.");

        }

        const data = await response.json();

        if (data.Response === "False") {

            throw new Error(data.Error || "Movie details unavailable.");

        }

        displayMovieDetails(data);

    }

    catch (error) {

        movieDetails.textContent = error.message;

    }

}

// ======================================
// 6. DISPLAY MOVIE DETAILS
// ======================================

function displayMovieDetails(movie) {

    const poster =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450/20202a/ffffff?text=No+Poster";

    movieDetails.innerHTML = `

        <div class="detail-layout">

            <img
                src="${poster}"
                alt="${movie.Title} poster"
            >

            <div class="detail-text">

                <h2>${movie.Title}</h2>

                <p><strong>Year:</strong> ${movie.Year}</p>

                <p><strong>Released:</strong> ${movie.Released}</p>

                <p><strong>Genre:</strong> ${movie.Genre}</p>

                <p><strong>Director:</strong> ${movie.Director}</p>

                <p><strong>Actors:</strong> ${movie.Actors}</p>

                <p><strong>Runtime:</strong> ${movie.Runtime}</p>

                <p><strong>IMDb Rating:</strong> ⭐ ${movie.imdbRating}</p>

                <p><strong>Plot:</strong> ${movie.Plot}</p>

            </div>

        </div>

    `;

}

// ======================================
// 7. HANDLE SEARCH FORM
// ======================================

searchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const searchTerm = movieInput.value.trim();

    if (searchTerm === "") {

        errorMessage.textContent = "Please enter a movie name.";

        errorMessage.classList.remove("hidden");

        return;

    }

    searchMovies(searchTerm);

});

// ======================================
// 8. HANDLE MOVIE DETAILS BUTTON
// ======================================

movieResults.addEventListener("click", (event) => {

    const button = event.target.closest(".details-btn");

    if (!button) return;

    const movieID = button.dataset.id;

    getMovieDetails(movieID);

});

// ======================================
// 9. CLOSE MOVIE MODAL
// ======================================

closeModal.addEventListener("click", () => {

    movieModal.classList.add("hidden");

});

// Close modal when clicking outside

movieModal.addEventListener("click", (event) => {

    if (event.target === movieModal) {

        movieModal.classList.add("hidden");

    }

});

// Close modal using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        movieModal.classList.add("hidden");

    }

});