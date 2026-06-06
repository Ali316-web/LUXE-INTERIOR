
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const mobileNav = document.getElementById('mobileNav');

mobileMenuButton.addEventListener('click', () => {
  const expanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
  mobileMenuButton.setAttribute('aria-expanded', String(!expanded));
  if (expanded) {
    mobileNav.setAttribute('hidden', '');
  } else {
    mobileNav.removeAttribute('hidden');
  }
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('hidden', '');
  });
});