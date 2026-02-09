const THEME_KEY = 'bookSearchTheme';
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
};

export function initThemeManager() {

  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = getSavedTheme();
  if (savedTheme) {
    setTheme(savedTheme);
  }
  themeToggle.addEventListener('click', toggleTheme);
}

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    console.error('Error reading theme from localStorage:', error);
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme to localStorage:', error);
  }
}


function setTheme(theme) {
  const body = document.body;
  const themeIcon = document.querySelector('.theme-icon');
  console.log('меняю:', theme);
  body.setAttribute('data-theme', theme);
  
  if (theme === THEMES.DARK) {
    themeIcon.textContent = '☀️';
  } else {
    themeIcon.textContent = '🌙';
  }

  saveTheme(theme);
}

function toggleTheme() {
  const body = document.body;
  const currentTheme = body.getAttribute('data-theme') || THEMES.LIGHT;
  const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
  
  console.log('Toggling from', currentTheme, 'to', newTheme);
  setTheme(newTheme);
}

export function getCurrentTheme() {
  return document.body.getAttribute('data-theme') || THEMES.LIGHT;
}
