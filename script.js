// Mobile menu toggle
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
if(toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
document.querySelectorAll('nav.links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Set active nav link berdasarkan halaman saat ini
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav.links a').forEach(a => {
  const href = a.getAttribute('href');
  if(href === page) a.classList.add('active');
});