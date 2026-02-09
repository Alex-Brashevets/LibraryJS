import { getFavorites, clearAllFavorites } from '../utils/storage.js';
import { createBookCard } from './bookCard.js';
import { updateFavoritesCount } from '../state/appState.js';

export function initFavorites() {
  const clearBtn = document.getElementById('clear-favorites');

  clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all favorites?')) {
      clearAllFavorites();
      displayFavorites();
      updateFavoritesCount();
    }
  });
}

export function displayFavorites() {
  const favoritesGrid = document.getElementById('favorites-grid');
  const favoritesMessage = document.getElementById('favorites-message');
  
  const favorites = getFavorites();

  favoritesGrid.innerHTML = '';
  favoritesMessage.textContent = '';
  favoritesMessage.className = 'status-message';

  if (favorites.length === 0) {
    favoritesMessage.textContent = 'No favorite books yet. Start adding books to your favorites!';
    favoritesMessage.className = 'status-message empty';
    return;
  }

  favorites.forEach(book => {
    const card = createBookCard(book, true);
    favoritesGrid.appendChild(card);
  });
}
