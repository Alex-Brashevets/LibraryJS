

const API_BASE_URL = 'https://openlibrary.org';
const COVER_BASE_URL = 'https://covers.openlibrary.org/b/id';

/**
 * Search for books by query
 * @param {string} query - Search query (title, author, or keyword)
 * @returns {Promise<Array>} Array of book objects
 */
export async function searchBooks(query) {
  if (!query || query.trim() === '') {
    throw new Error('Please enter a search query');
  }

  const url = `${API_BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=50`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network error occurred');
    }

    const data = await response.json();

    if (!data.docs || data.docs.length === 0) {
      return [];
    }

    return data.docs.map(book => formatBookData(book));
  } catch (error) {
    throw new Error(error.message || 'Failed to fetch books');
  }
}

/**
 * Format book data from API response
 * @param {Object} book - Raw book data from API
 * @returns {Object} Formatted book object
 */
function formatBookData(book) {
  return {
    key: book.key || '',
    title: book.title || 'Unknown Title',
    author_name: book.author_name || ['Unknown Author'],
    first_publish_year: book.first_publish_year || 'N/A',
    cover_i: book.cover_i || null,
    coverUrl: book.cover_i 
      ? `${COVER_BASE_URL}/${book.cover_i}-M.jpg` 
      : null,
    isbn: book.isbn ? book.isbn[0] : null,
    number_of_pages_median: book.number_of_pages_median || null
  };
}

/**
 * Get cover URL for a book
 * @param {number} coverId - Cover ID
 * @param {string} size - Size (S, M, L)
 * @returns {string} Cover URL
 */
export function getCoverUrl(coverId, size = 'M') {
  return `${COVER_BASE_URL}/${coverId}-${size}.jpg`;
}