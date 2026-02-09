
const STORAGE_KEY = 'bookSearchFavorites';

export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error);
    return [];
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
  }
}

export function addToFavorites(book) {
  const favorites = getFavorites();
  
  if (!favorites.some(fav => fav.key === book.key)) {
    favorites.push(book);
    saveFavorites(favorites);
  }
}

export function removeFromFavorites(bookKey) {
  const favorites = getFavorites();
  const filtered = favorites.filter(book => book.key !== bookKey);
  saveFavorites(filtered);
}

export function isFavorite(bookKey) {
  const favorites = getFavorites();
  return favorites.some(book => book.key === bookKey);
}

export function clearAllFavorites() {
  saveFavorites([]);
}

export function getFavoritesCount() {
  return getFavorites().length;
}
