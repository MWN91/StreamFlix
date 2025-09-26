import { BASE_URL, API_KEY, IMAGE_BASE_URL, fetchData } from "./config.js";

// ==================== ROWS ====================
function displayTop10(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = items
    .map((item, index) => {
      if (!item.poster_path) return "";
      return `
        <div class="item">
          <div class="number">${index + 1}</div>
          <div>
            <img src="${IMAGE_BASE_URL}${item.poster_path}" 
                 alt="${item.title || item.name}" 
                 class="row__posterLarge">
          </div>
        </div>
      `;
    })
    .join("");
}

function displayMovies(containerSelector, items) {
  const container = document.querySelector(containerSelector);
  container.innerHTML = items
    .map((item) => {
      if (!item.poster_path) return "";
      return `<img src="${IMAGE_BASE_URL}${item.poster_path}" 
                   alt="${item.title || item.name}" 
                   class="row__poster">`;
    })
    .join("");
}

export async function loadTop10() {
  const data = await fetchData(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=fr-FR`);
  displayTop10(".row_posters-10", data.results.slice(0, 10));
}

export async function loadRecentMovies() {
  const data = await fetchData(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=fr-FR`);
  displayMovies(".row_posters.movies", data.results);
}

export async function loadRecentSeries() {
  const data = await fetchData(`${BASE_URL}/tv/on_the_air?api_key=${API_KEY}&language=fr-FR`);
  displayMovies(".row_posters.series", data.results);
}
