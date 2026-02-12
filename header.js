window.addEventListener('headerLoaded', () => {

// Navbar transparency on scroll
window.addEventListener('scroll', function () {
  const nav = document.querySelector('nav');
  if (window.scrollY > 0) {
    nav.classList.add('shadow-sm');
  } else {
    nav.classList.remove('shadow-sm');
  }
});

// Mobile Menu Toggle with Animation
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
const icon = document.getElementById('menu-icon');

btn.addEventListener('click', () => {
  // Toggle the open class for logic if needed, but here we toggle Tailwind utility classes
  if (menu.classList.contains('scale-y-0')) {
    // Open Menu
    menu.classList.remove('scale-y-0', 'opacity-0');
    menu.classList.add('scale-y-100', 'opacity-100');
    icon.textContent = 'close';
  } else {
    // Close Menu
    menu.classList.remove('scale-y-100', 'opacity-100');
    menu.classList.add('scale-y-0', 'opacity-0');
    icon.textContent = 'menu';
  }
});

});