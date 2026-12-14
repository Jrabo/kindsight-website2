const toggle = document.querySelector('.menu-btn');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕ Close' : '☰ Menu';
});
