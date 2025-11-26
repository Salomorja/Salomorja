document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.querySelector('.main-nav ul');
  const themeToggle = document.getElementById('themeToggle');

  // Мобильное меню (выезжает справа)
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Переключение темы
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (document.body.getAttribute('data-theme') === 'dark') {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
      } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
      }
    });

    // Загрузка темы из localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.body.setAttribute('data-theme', savedTheme);
      if (savedTheme === 'dark') {
        themeToggle.textContent = '☀️';
      } else {
        themeToggle.textContent = '🌙';
      }
    }
  }

  // Навигация в sidebar (по клику на заголовок)
  const navHeader = document.querySelector('.sidebar h3:nth-of-type(1)');
  const sidebarNav = document.querySelector('.sidebar-nav');

  if (navHeader && sidebarNav) {
    navHeader.addEventListener('click', () => {
      sidebarNav.classList.toggle('active');
      navHeader.classList.toggle('active');
    });
  }

  // Полезные ресурсы в sidebar (по клику на заголовок)
  const resourcesHeader = document.querySelector('.sidebar h3:nth-of-type(2)');
  const sidebarResources = document.querySelector('.sidebar-resources');

  if (resourcesHeader && sidebarResources) {
    resourcesHeader.addEventListener('click', () => {
      sidebarResources.classList.toggle('active');
      resourcesHeader.classList.toggle('active');
    });
  }
});