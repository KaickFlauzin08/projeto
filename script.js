document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.info-menu');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});