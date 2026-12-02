const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
function setMenuOpen(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', event => { if (event.target.closest('a')) setMenuOpen(false); });
document.addEventListener('click', event => { if (!event.target.closest('header')) setMenuOpen(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) { setMenuOpen(false); menuBtn.focus(); }
});
window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenuOpen(false); });
