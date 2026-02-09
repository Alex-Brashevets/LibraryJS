import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/storage.js';
import { updateFavoritesCount } from '../state/appState.js';

export function createBookCard(book, isFavoritePage = false) {
  const card = document.createElement('div');
  card.className = 'book-card';
  card.setAttribute('data-testid', 'book-card');
  card.setAttribute('data-book-key', book.key);

  const coverDiv = document.createElement('div');
  coverDiv.className = 'book-cover';

  if (book.coverUrl) {
    const img = document.createElement('img');
    img.src = book.coverUrl;
    img.alt = `${book.title} cover`;
    img.loading = 'lazy';
    img.onerror = () => {
      coverDiv.innerHTML = '<div class=\"no-cover\">No Cover Available</div>';
    };
    coverDiv.appendChild(img);
  } else {
    coverDiv.innerHTML = '<div class=\"no-cover\">No Cover Available</div>';
  }

  const infoDiv = document.createElement('div');
  infoDiv.className = 'book-info';

  const title = document.createElement('h3');
  title.className = 'book-title';
  title.textContent = book.title;
  title.setAttribute('data-testid', 'book-title');

  const author = document.createElement('p');
  author.className = 'book-author';
  author.textContent = Array.isArray(book.author_name) 
    ? book.author_name.join(', ') 
    : book.author_name;
  author.setAttribute('data-testid', 'book-author');

  const year = document.createElement('p');
  year.className = 'book-year';
  year.textContent = `First published: ${book.first_publish_year}`;
  year.setAttribute('data-testid', 'book-year');

  infoDiv.appendChild(title);
  infoDiv.appendChild(author);
  infoDiv.appendChild(year);

  const favoriteBtn = document.createElement('button');
  favoriteBtn.className = 'favorite-btn';
  favoriteBtn.setAttribute('data-testid', 'favorite-btn');
  
  const isBookFavorite = isFavorite(book.key);
  
  if (isFavoritePage) {
    favoriteBtn.textContent = 'Remove';
    favoriteBtn.classList.add('remove');
  } else {
    favoriteBtn.textContent = isBookFavorite ? 'In Favorites' : 'Add to Favorites';
    if (isBookFavorite) {
      favoriteBtn.classList.add('active');
    }
  }

  favoriteBtn.addEventListener('click', () => {
    handleFavoriteClick(book, favoriteBtn, isFavoritePage, card);
  });

  card.appendChild(coverDiv);
  card.appendChild(infoDiv);
  card.appendChild(favoriteBtn);

  return card;
}

function handleFavoriteClick(book, button, isFavoritePage, card) {
  if (isFavoritePage) {
    removeFromFavorites(book.key);
    card.remove();
    updateFavoritesCount();
    const favoritesGrid = document.getElementById('favorites-grid');
    if (favoritesGrid.children.length === 0) {
      const message = document.getElementById('favorites-message');
      message.textContent = 'No favorite books yet. Start adding books to your favorites!';
      message.className = 'status-message empty';
    }
  } else {
    const isCurrentlyFavorite = isFavorite(book.key);
    
    if (isCurrentlyFavorite) {
      removeFromFavorites(book.key);
      button.textContent = 'Add to Favorites';
      button.classList.remove('active');
    } else {
      addToFavorites(book);
      button.textContent = 'In Favorites';
      button.classList.add('active');
    }
    updateFavoritesCount();
  }
}
