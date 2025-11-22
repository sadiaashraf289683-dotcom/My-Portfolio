// Gallery functionality for car details page

document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.querySelector('.main-image');
    const galleryImages = document.querySelectorAll('.image-gallery img');

    if (mainImage && galleryImages.length > 0) {
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                // Update main image
                mainImage.src = this.src;
                mainImage.alt = this.alt;

                // Remove active class from all gallery images
                galleryImages.forEach(galleryImg => {
                    galleryImg.classList.remove('active');
                });

                // Add active class to clicked image
                this.classList.add('active');
            });
        });

        // Set first gallery image as active initially
        galleryImages[0].classList.add('active');
    }
});

// Lightbox functionality (optional enhancement)
function openLightbox(imageSrc, imageAlt) {
    // Create lightbox elements if they don't exist
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
            <img src="" alt="" id="lightbox-img">
        `;
        document.body.appendChild(lightbox);
    }

    // Set image
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imageSrc;
    lightboxImg.alt = imageAlt;

    // Show lightbox
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
    }
}

// Add click handlers to gallery images for lightbox
document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('.image-gallery img, .main-image');

    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            openLightbox(this.src, this.alt);
        });
    });

    // Close lightbox when clicking outside the image
    document.addEventListener('click', function(e) {
        const lightbox = document.querySelector('.lightbox');
        if (lightbox && lightbox.classList.contains('active') && e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});
