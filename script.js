// Cursor Glow Effect
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => {
    cursorGlow.style.width = '350px';
    cursorGlow.style.height = '350px';
    cursorGlow.style.background = 'radial-gradient(circle, rgba(88, 166, 255, 0.6) 0%, rgba(0,0,0,0) 70%)';
});

document.addEventListener('mouseup', () => {
    cursorGlow.style.width = '400px';
    cursorGlow.style.height = '400px';
    cursorGlow.style.background = 'radial-gradient(circle, rgba(88, 166, 255, 0.4) 0%, rgba(0,0,0,0) 70%)';
});

// Mobile Navigation
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li a');

burger.addEventListener('click', () => {
    // Toggle Nav
    nav.classList.toggle('active');
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

// Close mobile nav when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('toggle');
    });
});

// Navbar background visibility on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Hide/Show navbar based on scroll direction
    if (currentScroll <= 0) {
        navbar.style.transform = "translateY(0)";
        navbar.style.padding = "1.5rem 5%";
    } else if (currentScroll > lastScroll && currentScroll > 100) {
        // Scroll Down
        navbar.style.transform = "translateY(-100%)";
    } else {
        // Scroll Up
        navbar.style.transform = "translateY(0)";
        navbar.style.padding = "1rem 5%";
    }
    
    lastScroll = currentScroll;
});

// Add fade-in animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial styles for animation
document.querySelectorAll('section > *, .skill-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});
