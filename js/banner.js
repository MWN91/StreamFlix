import { BASE_URL, API_KEY, IMAGE_BASE_URL, fetchData } from "./config.js";

// ==================== BANNER ====================
export async function loadRandomBannerMovie() {
  const data = await fetchData(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`);
  const movies = data.results;
  const randomMovie = movies[Math.floor(Math.random() * movies.length)];

  const bannerImage = document.getElementById("banner-image");
  const bannerTitle = document.getElementById("banner-title");
  const bannerDescription = document.getElementById("banner-description");

  bannerImage.src = `${IMAGE_BASE_URL}${randomMovie.backdrop_path || randomMovie.poster_path}`;
  bannerTitle.textContent = randomMovie.title;
  bannerDescription.textContent =
    randomMovie.overview.length > 250
      ? randomMovie.overview.slice(0, 250) + "..."
      : randomMovie.overview;
}
