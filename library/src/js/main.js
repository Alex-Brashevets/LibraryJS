
import { initSearch, performSearch } from './components/search.js';
import { initFavorites, displayFavorites } from './components/favorites.js';
import { initThemeManager } from './utils/themeManager.js';
import { updateFavoritesCount } from './state/appState.js';

document.addEventListener('DOMContentLoaded', () => {
  initThemeManager();
  initSearch();
  initFavorites();
  initNavigation();
  updateFavoritesCount();
});

function initNavigation() {
  const navSearch = document.getElementById('nav-search');
  const navFavorites = document.getElementById('nav-favorites');
  const searchSection = document.getElementById('search-section');
  const favoritesSection = document.getElementById('favorites-section');

  navSearch.addEventListener('click', () => {
    navSearch.classList.add('active');
    navFavorites.classList.remove('active');
    searchSection.classList.add('active');
    favoritesSection.classList.remove('active');
  });

  navFavorites.addEventListener('click', () => {
    navFavorites.classList.add('active');
    navSearch.classList.remove('active');
    favoritesSection.classList.add('active');
    searchSection.classList.remove('active');
    displayFavorites();
  });
}
