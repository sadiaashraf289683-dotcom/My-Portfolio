// SuperShop JavaScript

// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "High-quality wireless headphones with noise cancellation.",
        price: "$99.99",
        image: "../assets/images/wirelessheadphones.png"
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Stay connected and track your fitness with this smart watch.",
        price: "$149.99",
        image: "../assets/images/smartwatch.png"
    },
    {
        id: 3,
        name: "Running Shoes",
        description: "Comfortable and durable running shoes for all terrains.",
        price: "$79.99",
        image: "../assets/images/running-shoes.png"
    },
    {
        id: 4,
        name: "Coffee Maker",
        description: "Brew the perfect cup of coffee every morning.",
        price: "$59.99",
        image: "../assets/images/coffeemaker.png"
    },
    {
        id: 5,
        name: "Modern Sunglasses",
        description: "Protect your eyes with these stylish sunglasses.",
        price: "$49.99",
        image: "../assets/images/fashion1.png"
    },
    {
        id: 6,
        name: "Leather Handbag",
        description: "A chic and spacious handbag for everyday use.",
        price: "$129.99",
        image: "../assets/images/fashion2.png"
    },
    {
        id: 7,
        name: "Vintage Camera",
        description: "Capture moments in style with this retro camera.",
        price: "$299.99",
        image: "../assets/images/fashion3.png"
    },
    {
        id: 8,
        name: "Sleek Backpack",
        description: "A durable and stylish backpack for work or travel.",
        price: "$89.99",
        image: "../assets/images/fashion4.png"
    }
];

// Load products dynamically
document.addEventListener('DOMContentLoaded', function() {
    const productsContainer = document.getElementById('products-grid');

    if (productsContainer) {
        products.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product-card loading';

            const encodedName = encodeURIComponent(product.name);
            const encodedPrice = encodeURIComponent(product.price);
            const encodedImage = encodeURIComponent(product.image);

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image" />
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                    <a href="cart.html?name=${encodedName}&price=${encodedPrice}&image=${encodedImage}" class="add-to-cart-btn">Add to Cart</a>
                </div>
            `;
            productsContainer.appendChild(card);

            // Stagger animation
            setTimeout(() => {
                card.classList.remove('loading');
            }, index * 100);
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
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Create success message
            const successMessage = document.createElement('div');
            successMessage.textContent = 'Thank you for contacting SuperShop! We will get back to you soon.';
            successMessage.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--primary-color);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
                font-family: 'Poppins', sans-serif;
                font-size: 1rem;
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                cursor: pointer;
            `;

            document.body.appendChild(successMessage);

            // Add click to dismiss
            successMessage.addEventListener('click', () => {
                successMessage.remove();
            });

            // Auto remove after 4 seconds
            setTimeout(() => {
                if (successMessage.parentNode) {
                    successMessage.remove();
                }
            }, 4000);

            this.reset();
        });
    }
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 50) {
        header.style.background = 'linear-gradient(135deg, rgba(76, 175, 80, 0.95), rgba(33, 150, 243, 0.95))';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'linear-gradient(135deg, var(--primary-color), var(--accent-color))';
        header.style.boxShadow = 'var(--shadow)';
    }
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

// Add CSS animation keyframes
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

    .loading {
        opacity: 0;
        transform: translateY(30px);
    }
`;
document.head.appendChild(style);

// Lazy loading for images (optional enhancement)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('.product-image').forEach(img => {
        imageObserver.observe(img);
    });
}
