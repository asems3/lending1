const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const yearNode = document.querySelector('#year');

if (yearNode) yearNode.textContent = new Date().getFullYear();

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Открыть меню' : 'Закрыть меню');
  mainNav?.classList.toggle('is-open', !isExpanded);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Открыть меню');
    mainNav.classList.remove('is-open');
  });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  formStatus.textContent = 'Готово: это демонстрация — запрос никуда не отправлен.';
  contactForm.reset();
});
