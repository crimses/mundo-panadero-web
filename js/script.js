// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menú responsive
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('is-open');
});

navList.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navList.classList.remove('is-open');
  });
});

// Envío de formulario de contacto (placeholder, sin backend)
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('¡Gracias por tu mensaje! Te responderemos a la brevedad.');
  contactForm.reset();
});
