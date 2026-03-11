// animations.js - Initialization of GSAP and Vanilla Tilt

document.addEventListener("DOMContentLoaded", () => {

    // 1. Remove Preloader
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        document.body.classList.remove('overflow-hidden');

        // Init Hero Animations once preloader is done
        initHeroAnimations();
    }, 1500); // 1.5s duration for demo purpose

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. GSAP ScrollReveal Animations
    gsap.registerPlugin(ScrollTrigger);

    // Fade in sections
    const sections = gsap.utils.toArray('.section-padding');
    sections.forEach(sec => {
        gsap.from(sec, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: sec,
                start: 'top 80%',
            }
        });
    });

    // About Page stats counter animation
    gsap.from('.stat-item h3', {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.stats',
            start: 'top 85%'
        }
    });

});

function initHeroAnimations() {
    // Stagger text and buttons in hero
    const tl = gsap.timeline();

    tl.from('.hero-title', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' })
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-buttons .btn', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
        .from('.hero-image-wrapper', { opacity: 0, x: 50, duration: 1, ease: 'power3.out' }, '-=0.8');

    // Setup Parallax for Hero Image on mouse move
    const heroSection = document.getElementById('home');
    const heroImg = document.querySelector('.hero-img');

    heroSection.addEventListener('mousemove', (e) => {
        const xPos = (e.clientX / window.innerWidth - 0.5) * 40;
        const yPos = (e.clientY / window.innerHeight - 0.5) * 40;

        gsap.to(heroImg, {
            rotationY: xPos,
            rotationX: -yPos,
            ease: 'power1.out',
            transformPerspective: 1000,
            transformOrigin: "center"
        });
    });

    heroSection.addEventListener('mouseleave', () => {
        gsap.to(heroImg, { rotationY: 0, rotationX: 0, duration: 1, ease: 'power3.out' });
    });
}

// Function to initialize tilt on newly added cards (called after rendering)
function initVanillaTilt() {
    VanillaTilt.init(document.querySelectorAll(".food-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.05
    });
}

// For exposing tilt function to main.js
window.initVanillaTilt = initVanillaTilt;
window.refreshScrollTriggers = () => ScrollTrigger.refresh();
