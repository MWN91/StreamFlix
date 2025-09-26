import { loadRandomBannerMovie } from "./banner.js";
import { loadTop10, loadRecentMovies, loadRecentSeries } from "./rows.js";
import "./search.js";
import "./dropdown.js";
import "./menu.js";

// ==================== INIT ====================
loadRandomBannerMovie();
loadTop10();
loadRecentMovies();
loadRecentSeries();
