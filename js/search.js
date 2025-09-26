import { BASE_URL, API_KEY, IMAGE_BASE_URL, fetchData } from "./config.js";

// ==================== RECHERCHE ====================
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

if (searchInput && searchResults) {
  searchInput.addEventListener("input", async () => {
    const query = searchInput.value.trim();
    if (query.length < 2) {
      searchResults.style.display = "none";
      searchResults.innerHTML = "";
      return;
    }

    const data = await fetchData(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&language=fr-FR&query=${encodeURIComponent(query)}`
    );

    if (!data.results.length) {
      searchResults.style.display = "none";
      return;
    }

    searchResults.innerHTML = data.results
      .filter((item) => item.media_type === "movie" || item.media_type === "tv")
      .map((item) => {
        const title = item.title || item.name;
        const poster = item.poster_path
          ? `${IMAGE_BASE_URL}${item.poster_path}`
          : "https://via.placeholder.com/50x75?text=?";

        return `
          <div class="result-item" data-id="${item.id}" data-type="${item.media_type}">
            <img src="${poster}" alt="${title}">
            <span>${title}</span>
          </div>
        `;
      })
      .join("");

    searchResults.style.display = "block";
  });

  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest(".result-item");
    if (!item) return;
    const id = item.dataset.id;
    const type = item.dataset.type;

    window.location.href = `/details.html?type=${type}&id=${id}`;
  });
}
