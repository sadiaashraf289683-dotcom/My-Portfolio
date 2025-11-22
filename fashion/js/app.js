// Fashion Website JavaScript

// Product data
const products = [
    {
        id: 1,
        name: "Floral Summer Dress",
        description: "Light and breezy floral dress perfect for summer days.",
        price: "$49.99",
        image: "../assets/images/fashion1.png"
    },
    {
        id: 2,
        name: "Classic Denim Jacket",
        description: "Timeless denim jacket with a comfortable fit.",
        price: "$79.99",
        image: "../assets/images/fashion2.png"
    },
    {
        id: 3,
        name: "Elegant Evening Gown",
        description: "Sophisticated gown for special occasions.",
        price: "$149.99",
        image: "../assets/images/fashion3.png"
    },
    {
        id: 4,
        name: "Casual Sneakers",
        description: "Comfortable and stylish sneakers for everyday wear.",
        price: "$59.99",
        image: "../assets/images/fashion4.png"
    }
];

// Load products dynamically
document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.getElementById('products-grid');

    if (productsGrid) {
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" />
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <span class="price">${product.price}</span>
                    <a href="fashion_order.html" class="order-btn">Order Now</a>
                </div>
            `;
            productsGrid.appendChild(card);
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

// Contact form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        // Create popup modal container
        const popupContainer = document.createElement('div');
        popupContainer.id = 'popup-container';
        popupContainer.style.position = 'fixed';
        popupContainer.style.top = '20px';
        popupContainer.style.right = '20px';
        popupContainer.style.backgroundColor = 'rgba(121, 66, 74, 0.95)';
        popupContainer.style.color = 'white';
        popupContainer.style.padding = '1rem 1.5rem';
        popupContainer.style.borderRadius = '10px';
        popupContainer.style.boxShadow = '0 4px 15px rgba(74, 44, 64, 0.4)';
        popupContainer.style.fontFamily = "'Poppins', sans-serif";
        popupContainer.style.fontSize = '1rem';
        popupContainer.style.zIndex = '3000';
        popupContainer.style.display = 'none';
        popupContainer.style.cursor = 'pointer';
        popupContainer.style.userSelect = 'none';
        popupContainer.style.animation = 'slideInRight 0.5s ease';
        document.body.appendChild(popupContainer);

        function showPopup(message) {
            popupContainer.textContent = message;
            popupContainer.style.display = 'block';
            setTimeout(() => {
                popupContainer.style.display = 'none';
            }, 4000);
        }

        popupContainer.addEventListener('click', () => {
            popupContainer.style.display = 'none';
        });

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showPopup('Thank you for contacting us! We will get back to you soon.');
            this.reset();
        });
    }
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(121, 66, 74, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(121, 66, 74, 0.9)';
        header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards for animation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});

// Add hover effects to product cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add CSS animation keyframes for popup
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
