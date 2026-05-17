// === 1. Данные о фильмах ===
const movies = [
  { title: "Дюна: Часть вторая", year: 2024, rating: "8.7/10", img: "https://via.placeholder.com/300x160/3b82f6/fff?text=Dune+2" },
  { title: "Оппенгеймер", year: 2023, rating: "8.9/10", img: "https://via.placeholder.com/300x160/ef4444/fff?text=Oppenheimer" },
  { title: "Барби", year: 2023, rating: "7.2/10", img: "https://via.placeholder.com/300x160/ec4899/fff?text=Barbie" },
  { title: "Побег из Шоушенка", year: 1994, rating: "9.3/10", img: "https://via.placeholder.com/300x160/10b981/fff?text=Shawshank" },
  { title: "Интерстеллар", year: 2014, rating: "8.8/10", img: "https://via.placeholder.com/300x160/f59e0b/fff?text=Interstellar" },
  { title: "Начало", year: 2010, rating: "8.8/10", img: "https://via.placeholder.com/300x160/8b5cf6/fff?text=Inception" }
];

const grid = document.getElementById('movie-grid');
const showMoreBtn = document.getElementById('show-more');
let visibleCount = 3;

// === 2. Рендер карточек ===
function renderMovies(count) {
  const toRender = movies.slice(grid.children.length, grid.children.length + count);
  toRender.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${movie.img}" alt="${movie.title}" class="card__img">
      <div class="card__body">
        <div class="card__title">${movie.title}</div>
        <div class="card__meta">${movie.year} • ★ ${movie.rating}</div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Скрываем кнопку, если больше нет фильмов
  if (grid.children.length >= movies.length) {
    showMoreBtn.style.display = 'none';
  }
}

showMoreBtn.addEventListener('click', () => {
  renderMovies(3);
});

// Инициализация первых карточек
renderMovies(visibleCount);

// === 3. Переключение темы + localStorage ===
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', next);
});

// === 4. Форма: валидация + console.log ===
const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const statusMsg = document.getElementById('form-status');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Сброс статуса
  statusMsg.className = 'form__status';
  statusMsg.textContent = '';
  emailInput.classList.remove('invalid');

  // Валидация
  let isValid = true;
  const name = form.name.value.trim();
  const email = emailInput.value.trim();
  const message = form.message.value.trim();

  if (!name || !message) {
    statusMsg.textContent = 'Заполните все обязательные поля';
    statusMsg.classList.add('error');
    isValid = false;
  }

  if (!emailRegex.test(email)) {
    statusMsg.textContent = 'Проверьте корректность email';
    statusMsg.classList.add('error');
    emailInput.style.borderColor = 'var(--error)';
    isValid = false;
  } else {
    emailInput.style.borderColor = 'var(--border)';
  }

  if (isValid) {
    const formData = { name, email, message };
    console.log('📤 Данные формы успешно отправлены:', formData);
    
    statusMsg.textContent = '✅ Сообщение отправлено! (данные в консоли)';
    statusMsg.classList.add('success');
    form.reset();
  }
});