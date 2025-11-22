// E-Learning Dashboard JavaScript

// Course data
const coursesData = [
    { title: 'Advanced Laravel', category: 'Laravel', image: '../assets/images/advancedlaravel.png' },
    { title: 'PHP for Beginners', category: 'PHP', image: '../assets/images/php.png' },
    { title: 'Vue.js Fundamentals', category: 'JavaScript', image: '../assets/images/vue_js.png' },
    { title: 'Laravel API Development', category: 'Laravel', image: '../assets/images/laravel.png' },
    { title: 'Object-Oriented PHP', category: 'PHP', image: '../assets/images/object.png' },
    { title: 'Modern JavaScript (ES6+)', category: 'JavaScript', image: '../assets/images/ES6.png' },
    { title: 'Building a REST API', category: 'Laravel', image: '../assets/images/rest.png' },
    { title: 'React for Beginners', category: 'JavaScript', image: '../assets/images/react.png' }
];

// DOM Elements
const coursesGrid = document.getElementById('courses-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

// Render courses function
const renderCourses = (filteredCourses) => {
    coursesGrid.innerHTML = '';
    filteredCourses.forEach((course, index) => {
        const card = document.createElement('a');
        card.href = `project_details.html?title=${encodeURIComponent(course.title)}`;
        card.className = 'course-card card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <img src="${course.image}" alt="${course.title}">
            <div class="course-info">
                <h4>${course.title}</h4>
                <span class="course-category">${course.category}</span>
            </div>
        `;
        coursesGrid.appendChild(card);
    });
};

// Filter courses function
const filterCourses = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = coursesData.filter(course => {
        const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
        const matchesSearch = course.title.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
    renderCourses(filtered);
};

// Code tab functionality
function openCodeTab(evt, codeName) {
    let i, codecontent, tablinks;
    codecontent = document.getElementsByClassName("code-content");
    for (i = 0; i < codecontent.length; i++) {
        codecontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tab-link");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(codeName).style.display = "block";
    evt.currentTarget.className += " active";
}

// Settings functionality
const applyTheme = (theme) => {
    const body = document.body;
    body.className = '';
    body.classList.add(`theme-${theme}`);
    if(localStorage.getItem('dashboard-density-v2')) {
        body.classList.add(`density-${localStorage.getItem('dashboard-density-v2')}`);
    }
    localStorage.setItem('dashboard-theme-v2', theme);
    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.theme === theme);
    });
};

const applyDensity = (density) => {
    const body = document.body;
    body.classList.remove('density-comfortable', 'density-compact');
    body.classList.add(`density-${density}`);
    localStorage.setItem('dashboard-density-v2', density);
    document.querySelectorAll('.density-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.density === density);
    });
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    // Load saved settings
    const savedTheme = localStorage.getItem('dashboard-theme-v2') || 'default';
    const savedDensity = localStorage.getItem('dashboard-density-v2') || 'comfortable';

    applyTheme(savedTheme);
    applyDensity(savedDensity);

    // Initial render
    filterCourses();
    document.querySelector('.tab-link.active').click();

    // Modal functionality
    const settingsBtn = document.getElementById('settings-btn');
    const modal = document.getElementById('settings-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    settingsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.style.display = 'flex';
    });

    const closeModal = () => modal.style.display = 'none';
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Event listeners
    searchInput.addEventListener('input', filterCourses);
    categoryFilter.addEventListener('change', filterCourses);

    document.querySelectorAll('.theme-option').forEach(option => {
        option.addEventListener('click', () => applyTheme(option.dataset.theme));
    });

    document.querySelectorAll('.density-btn').forEach(button => {
        button.addEventListener('click', () => applyDensity(button.dataset.density));
    });

    // Add smooth scrolling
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

    // Add loading animation
    setTimeout(() => {
        body.classList.add('loaded');
    }, 100);

    // Add hover effects
    document.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('course-card')) {
            e.target.style.transform = 'translateY(-8px) scale(1.02)';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('course-card')) {
            e.target.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('settings-modal');
        if (modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    }
});

// Add responsive sidebar toggle (for mobile)
const createSidebarToggle = () => {
    const toggleBtn = document.createElement('button');
    toggleBtn.innerHTML = '☰';
    toggleBtn.style.cssText = `
        position: fixed;
        top: 1rem;
        left: 1rem;
        z-index: 101;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 0.5rem;
        border-radius: 4px;
        cursor: pointer;
        display: none;
    `;
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.querySelector('.sidebar').classList.toggle('show');
    });

    const checkScreenSize = () => {
        if (window.innerWidth <= 768) {
            toggleBtn.style.display = 'block';
        } else {
            toggleBtn.style.display = 'none';
            document.querySelector('.sidebar').classList.remove('show');
        }
    };

    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
};

document.addEventListener('DOMContentLoaded', createSidebarToggle);

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.course-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 200);
});
