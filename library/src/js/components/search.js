
import { searchBooks } from '../api/openLibrary.js';
import { createBookCard } from './bookCard.js';
import { debounce } from '../utils/debounce.js';
import { appState, setSearchResults, setAuthors } from '../state/appState.js';

let currentQuery = '';

export function initSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const authorFilter = document.getElementById('author-filter');

  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
      performSearch(query);
    }
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        performSearch(query);
      }
    }
  });

  const debouncedSearch = debounce((query) => {
    if (query.length >= 3) {
      performSearch(query);
    }
  }, 500);

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    debouncedSearch(query);
  });

  authorFilter.addEventListener('change', (e) => {
    filterByAuthor(e.target.value);
  });
}

export async function performSearch(query) {
  currentQuery = query;
  const resultsGrid = document.getElementById('results-grid');
  const statusMessage = document.getElementById('status-message');
  const authorFilter = document.getElementById('author-filter');

  statusMessage.textContent = 'Loading...';
  statusMessage.className = 'status-message loading';
  resultsGrid.innerHTML = '';
  authorFilter.innerHTML = '<option value=\"\">All Authors</option>';

  try {
    const books = await searchBooks(query);

    if (books.length === 0) {
      statusMessage.textContent = 'No books found';
      statusMessage.className = 'status-message error';
      setSearchResults([]);
      return;
    }

    setSearchResults(books);

    const authors = extractAuthors(books);
    setAuthors(authors);
    populateAuthorFilter(authors);

    displayResults(books);
    statusMessage.textContent = '';
    statusMessage.className = 'status-message';

  } catch (error) {
    statusMessage.textContent = error.message;
    statusMessage.className = 'status-message error';
    resultsGrid.innerHTML = '';
    setSearchResults([]);
  }
}

function displayResults(books) {
  const resultsGrid = document.getElementById('results-grid');
  resultsGrid.innerHTML = '';

  books.forEach(book => {
    const card = createBookCard(book, false);
    resultsGrid.appendChild(card);
  });
}

function extractAuthors(books) {
  const authorsSet = new Set();
  
  books.forEach(book => {
    if (book.author_name && Array.isArray(book.author_name)) {
      book.author_name.forEach(author => authorsSet.add(author));
    }
  });

  return Array.from(authorsSet).sort();
}

function populateAuthorFilter(authors) {
  const authorFilter = document.getElementById('author-filter');
  
  authors.forEach(author => {
    const option = document.createElement('option');
    option.value = author;
    option.textContent = author;
    authorFilter.appendChild(option);
  });
}

function filterByAuthor(authorName) {
  const { searchResults } = appState;

  if (!authorName) {
    displayResults(searchResults);
    return;
  }

  const filtered = searchResults.filter(book => {
    return book.author_name && book.author_name.includes(authorName);
  });

  displayResults(filtered);
}