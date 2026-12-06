// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // Mobile Menu Toggle
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function () {
            mobileMenu.classList.toggle('active');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', function () {
                mobileMenu.classList.remove('active');
            });
        });

        document.addEventListener('click', function (e) {
            if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
                mobileMenu.classList.remove('active');
            }
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const offset = 90;
                window.scrollTo({
                    top: targetSection.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active Navigation Link Highlighting on Scroll
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;
        let current = 'home';

        sections.forEach(sec => {
            const top = sec.offsetTop - 160;
            const height = sec.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                current = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const cat = item.getAttribute('data-category');
                if (filterValue === 'all' || cat === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Lightbox Functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxCaption = document.getElementById('lightbox-caption');

    const galleryImages = [
        './attached_assets/gallery-1.jpg',
        './attached_assets/gallery-2.jpg',
        './attached_assets/gallery-3.jpg'
    ];

    const imageAlts = [
        'Professional Portrait',
        'Casual Portrait',
        'Evening Lights'
    ];

    let currentImageIndex = 0;
    let currentScale = 1;
    let isDragging = false;
    let startX = 0, startY = 0, translateX = 0, translateY = 0;

    function updateLightbox() {
        lightboxImg.src = galleryImages[currentImageIndex];
        lightboxImg.alt = imageAlts[currentImageIndex];
        if (lightboxCounter) lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
        if (lightboxCaption) lightboxCaption.textContent = imageAlts[currentImageIndex];
    }

    window.openLightbox = function (index) {
        currentImageIndex = index;
        updateLightbox();
        lightbox.style.display = 'block';
        resetZoom();
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function () {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
        resetZoom();
    };

    window.changeSlide = function (dir) {
        currentImageIndex = (currentImageIndex + dir + galleryImages.length) % galleryImages.length;
        updateLightbox();
        resetZoom();
    };

    window.zoomIn = function () {
        currentScale = Math.min(currentScale * 1.2, 3);
        updateImageTransform();
    };

    window.zoomOut = function () {
        currentScale = Math.max(currentScale / 1.2, 0.5);
        updateImageTransform();
    };

    window.resetZoom = function () {
        currentScale = 1;
        translateX = 0;
        translateY = 0;
        updateImageTransform();
    };

    function updateImageTransform() {
        lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${currentScale})`;
    }

    if (lightboxImg) {
        lightboxImg.addEventListener('mousedown', e => {
            if (currentScale > 1) {
                isDragging = true;
                startX = e.clientX - translateX;
                startY = e.clientY - translateY;
            }
        });
        document.addEventListener('mousemove', e => {
            if (isDragging && currentScale > 1) {
                translateX = e.clientX - startX;
                translateY = e.clientY - startY;
                updateImageTransform();
            }
        });
        document.addEventListener('mouseup', () => { isDragging = false; });
    }

    document.addEventListener('keydown', function (e) {
        if (lightbox && lightbox.style.display === 'block') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') changeSlide(-1);
            if (e.key === 'ArrowRight') changeSlide(1);
            if (e.key === '+' || e.key === '=') zoomIn();
            if (e.key === '-') zoomOut();
            if (e.key === '0') resetZoom();
        }
    });

    if (lightbox) {
        lightbox.addEventListener('click', e => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
    }
});
