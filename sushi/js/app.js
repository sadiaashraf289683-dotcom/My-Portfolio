// Sushi Restaurant JavaScript

// Menu items data
const menuItems = [
    {
        name: "Tuna Sushi",
        description: "Delicious tuna wrapped with seasoned rice and nori.",
        image: "../assets/images/sushi.jpg",
        rating: 5
    },
    {
        name: "Salmon Sushi",
        description: "Fresh salmon with traditional Japanese flavor.",
        image: "../assets/images/sushi1.png",
        rating: 5
    },
    {
        name: "California Roll",
        description: "Crab, avocado, and cucumber roll with sesame seeds.",
        image: "../assets/images/sushi3.png",
        rating: 5
    },
    {
        name: "Spicy Tuna Roll",
        description: "Spicy tuna with cucumber and spicy mayo.",
        image: "../assets/images/sushi4.png",
        rating: 5
    },
    {
        name: "Vegetable Roll",
        description: "Mixed vegetables with avocado and sesame.",
        image: "../assets/images/sushi5.png",
        rating: 5
    },
    {
        name: "Dragon Roll",
        description: "Eel and cucumber topped with avocado.",
        image: "../assets/images/sushi6.png",
        rating: 5
    },
    {
        name: "Rainbow Roll",
        description: "California roll topped with assorted fish.",
        image: "../assets/images/sushi7.png",
        rating: 5
    },
    {
        name: "Tempura Roll",
        description: "Shrimp tempura with avocado and eel sauce.",
        image: "../assets/images/sushi8.png",
        rating: 5
    }
];

// Gallery images
const galleryImages = [
    "../assets/images/sushi1.png",
    "../assets/images/sushi5.png",
    "../assets/images/sushi3.png",
    "../assets/images/sushi4.png"
];

// Load menu items dynamically
document.addEventListener('DOMContentLoaded', function() {
    const menuCards = document.querySelector('.menu-cards');

    if (menuCards) {
        menuItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-item';
            card.style.animationDelay = `${index * 0.1}s`;

            const stars = '★'.repeat(item.rating);

            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <button onclick="location.href='order.html'">Order Now</button>
                <div class="stars">${stars}</div>
            `;
            menuCards.appendChild(card);
        });
    }

    // Load gallery images
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        galleryImages.forEach(src => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = 'Sushi Gallery';
            galleryGrid.appendChild(img);
        });
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lightbox functionality
document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    if (lightbox && lightboxImg) {
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                lightbox.classList.add('active');
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
            });
        });

        // Close lightbox functions
        window.closeLightbox = function() {
            lightbox.classList.remove('active');
        };

        // Close on outside click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                closeLightbox();
            }
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
});

// Add scroll effect to navigation
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav-bar1');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        nav.style.backgroundColor = 'transparent';
        nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Add hover effects to menu items
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Animate hero text sequentially
document.addEventListener('DOMContentLoaded', function() {
    const heroElements = document.querySelectorAll('.restaurant-hero h4, .restaurant-hero h1, .restaurant-hero p');

    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        setTimeout(() => {
            element.style.animation = 'none'; // Reset animation
            element.offsetHeight; // Trigger reflow
            element.style.animation = element.tagName === 'H4' ? 'slideIn 2s ease-out forwards' :
                                     element.tagName === 'H1' ? 'slideIn 2s ease-out forwards' :
                                     'fadeInUp 2.5s ease-out forwards';
        }, index * 500);
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.restaurant-hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }

    body.loaded {
        opacity: 1;
    }

    .menu-item {
        opacity: 0;
        animation: fadeIn 0.6s ease-out forwards;
    }
`;
document.head.appendChild(style);
