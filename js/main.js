// main.js - Core Application Logic

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderCategories();
    renderMenu('All');
    renderDeals();
});

// Navigation & Mobile Menu
function initNavigation() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle Mobile Menu
    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        if (mobileMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            gsap.fromTo(mobileLinks,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out', delay: 0.2 }
            );
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close Mobile Menu on Link Click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active state on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// Render Category Filters
function renderCategories() {
    const filterContainer = document.getElementById('category-filters');
    if (!filterContainer) return;

    filterContainer.innerHTML = menuCategories.map((cat, index) => `
        <button class="category-btn ${index === 0 ? 'active' : ''}" data-category="${cat}">
            ${cat}
        </button>
    `).join('');

    // Add click listeners to category buttons
    const buttons = filterContainer.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            buttons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');

            // Render specific category
            const category = e.target.getAttribute('data-category');
            renderMenu(category);
        });
    });
}

// Render Menu Items
function renderMenu(category) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    const filteredItems = category === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    // Fade out current items smoothly
    gsap.to(menuGrid, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
            menuGrid.innerHTML = filteredItems.map(item => createFoodCardHTML(item)).join('');

            // Initialize 3D Tilt on newly generated cards
            if (window.initVanillaTilt) window.initVanillaTilt();

            // Fade in new items
            gsap.to(menuGrid, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });

            // Re-calc scroll triggers for GSAP because heights changed
            if (window.refreshScrollTriggers) setTimeout(window.refreshScrollTriggers, 500);
        }
    });
}

// Render Deals
function renderDeals() {
    const dealsGrid = document.getElementById('deals-grid');
    if (!dealsGrid) return;

    dealsGrid.innerHTML = hotDeals.map(deal => createFoodCardHTML(deal, true)).join('');

    // Initialize 3D Tilt on deals cards
    if (window.initVanillaTilt) window.initVanillaTilt();
}

// Generate the HTML for an individual food/deal card
function createFoodCardHTML(item, isDeal = false) {
    // Stringify item for inline onclick function
    const itemData = JSON.stringify(item).replace(/"/g, '&quot;');

    return `
        <div class="food-card">
            <div class="food-card-img-wrapper">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="food-card-content">
                <h3>${item.name}</h3>
                <p class="desc">${item.desc}</p>
                <div class="price">Rs ${item.price}</div>
                <div class="food-card-actions">
                    <button class="btn btn-outline btn-sm" onclick="addToCart(${itemData})">Add to Cart</button>
                    <button class="btn btn-primary btn-sm" onclick="orderNow(${itemData})">Order Now</button>
                </div>
            </div>
        </div>
    `;
}

// Specific Order Now logic direct from card
window.orderNow = function (item) {
    addToCart(item); // Ensure it's in cart first
    openOrderModal(); // Open checkout directly
};
