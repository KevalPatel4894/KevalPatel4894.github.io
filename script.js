// Switch between Portfolio and Resume views
function switchView(viewName) {
  const portfolioView = document.getElementById('portfolioView');
  const resumeView = document.getElementById('resumeView');
  const btnPortfolio = document.getElementById('btnPortfolioView');
  const btnResume = document.getElementById('btnResumeView');

  if (viewName === 'resume') {
    portfolioView.classList.remove('active');
    resumeView.classList.add('active');
    btnPortfolio.classList.remove('active');
    btnResume.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, null, '#resume');
  } else {
    resumeView.classList.remove('active');
    portfolioView.classList.add('active');
    btnResume.classList.remove('active');
    btnPortfolio.classList.add('active');
    history.replaceState(null, null, '#portfolio');
  }
}

// Light / Dark Theme toggle
function toggleTheme() {
  const body = document.body;
  const isLight = body.classList.toggle('light-theme');
  const themeToggle = document.getElementById('themeToggle');
  
  if (isLight) {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem('keval_theme', 'light');
  } else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('keval_theme', 'dark');
  }
}

// Check saved theme
(function initTheme() {
  const saved = localStorage.getItem('keval_theme');
  if (saved === 'light') {
    document.body.classList.add('light-theme');
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
  }
})();

// Check initial hash (e.g., #resume)
window.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash === '#resume') {
    switchView('resume');
  }

  // Project filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
