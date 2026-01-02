// Scroll reveal animations
function revealOnScroll() {
    const elements = document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right');

    elements.forEach(el => {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight - 80) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Mobile side menu toggle (☰ icon + round header icon)
const sideMenu   = document.querySelector('.side-menu');
const menuToggle = document.querySelector('.menu-toggle');
const headerMenu = document.querySelector('.header-menu');

function toggleMenu() {
    if (!sideMenu) return;
    sideMenu.classList.toggle('active');
}

if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
if (headerMenu) headerMenu.addEventListener('click', toggleMenu);