const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('noma-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function setTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Activer le thème clair' : 'Activer le thème sombre');
  themeToggle.querySelector('.toggle-label').textContent = isDark ? 'Mode clair' : 'Mode sombre';
}

setTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

themeToggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  setTheme(isDark);
  localStorage.setItem('noma-theme', isDark ? 'dark' : 'light');
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.add-button').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    toast.textContent = `${product} a rejoint votre sélection.`;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2800);
  });
});
