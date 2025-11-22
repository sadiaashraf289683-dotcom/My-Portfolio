// Lightbox functionality for image viewing
document.addEventListener('DOMContentLoaded', function() {
    // Create lightbox elements
    const lightboxHTML = `
        <div class="lightbox" id="lightbox">
            <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
            <img src="" alt="Preview" id="lightbox-img">
        </div>
    `;

    // Append lightbox to body if it doesn't exist
    if (!document.getElementById('lightbox')) {
        document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    }

    // Add lightbox styles if not already present
    if (!document.querySelector('#lightbox-styles')) {
        const styles = `
            <style id="lightbox-styles">
                /* Lightbox Modal */
                .lightbox {
                    position: fixed;
                    top: 0; left: 0;
                    width: 100vw;
                    height: 100vh;
                    background-color: rgba(0, 0, 0, 0.85);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    visibility: hidden;
                    opacity: 0;
                    transition: 0.3s ease;
                    z-index: 9999;
                }

                .lightbox img {
                    max-width: 90%;
                    max-height: 80%;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                }

                .lightbox.active {
                    visibility: visible;
                    opacity: 1;
                }

                .lightbox-close {
                    position: absolute;
                    top: 20px;
                    right: 30px;
                    font-size: 2rem;
                    color: #fff;
                    cursor: pointer;
                    z-index: 10000;
                }

                .lightbox-close:hover {
                    color: #f9c846;
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    // Function to open lightbox
    window.openLightbox = function(src, alt) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        lightbox.classList.add('active');
        lightboxImg.src = src;
        lightboxImg.alt = alt || 'Image Preview';
    };

    // Function to close lightbox
    window.closeLightbox = function() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
    };

    // Add click event to all images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Skip logos and icons
        if (!img.classList.contains('logo') &&
            !img.classList.contains('fav-icon') &&
            !img.classList.contains('sushiIcon') &&
            !img.classList.contains('supershoplogo') &&
            !img.classList.contains('sadialogo') &&
            !img.classList.contains('fashion_fav_icon') &&
            !img.classList.contains('favcaricon') &&
            img.src &&
            !img.src.includes('logo') &&
            !img.src.includes('icon') &&
            !img.src.includes('favicon')) {

            img.style.cursor = 'pointer';
            img.addEventListener('click', function() {
                openLightbox(this.src, this.alt);
            });
        }
    });

    // Close on outside click
    document.addEventListener('click', function(e) {
        const lightbox = document.getElementById('lightbox');
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
});
