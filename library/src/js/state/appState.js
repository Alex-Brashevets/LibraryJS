import { getFavoritesCount } from '../utils/storage.js';

export const appState = {
  searchResults: [],
  authors: [],
  currentFilter: ''
};

export function setSearchResults(results) {
  appState.searchResults = results;
}

export function setAuthors(authors) {
  appState.authors = authors;
}

export function updateFavoritesCount() {
  const countBadge = document.getElementById('favorites-count');
  const count = getFavoritesCount();
  
  countBadge.textContent = count;
  countBadge.style.display = count > 0 ? 'inline-block' : 'none';
}
