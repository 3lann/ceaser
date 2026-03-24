/* ========================================
   DAR QALB AL-ALAM — Fragrance Destination
   Scroll Animations, Navigation & Modals
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Scroll Reveal --- */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Navbar scroll effect --- */
    const nav = document.getElementById('mainNav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });

    /* --- Mobile nav toggle --- */
    const navToggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
            document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* --- Smooth scroll for in-page links --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- Parallax effect on hero bg --- */
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        if (heroBg) {
            heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
        }
    }, { passive: true });

    /* --- YouTube Video Modal --- */
    const videoModal = document.getElementById('videoModal');
    const videoModalBackdrop = document.getElementById('videoModalBackdrop');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoModalIframe = document.getElementById('videoModalIframe');

    function openVideo(youtubeId) {
        if (!videoModal || !videoModalIframe) return;
        videoModalIframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
        videoModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeVideo() {
        if (!videoModal || !videoModalIframe) return;
        videoModal.classList.remove('open');
        videoModalIframe.src = '';
        document.body.style.overflow = '';
    }

    // Click handlers for video cards
    document.querySelectorAll('[data-youtube-id]').forEach(el => {
        el.addEventListener('click', () => {
            openVideo(el.dataset.youtubeId);
        });
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openVideo(el.dataset.youtubeId);
            }
        });
    });

    if (videoModalBackdrop) {
        videoModalBackdrop.addEventListener('click', closeVideo);
    }
    if (videoModalClose) {
        videoModalClose.addEventListener('click', closeVideo);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVideo();
            closeLightbox();
        }
    });

    /* --- Photo Lightbox --- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightbox(src, alt) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt || 'Photo';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox || !lightboxImg) return;
        lightbox.classList.remove('open');
        lightboxImg.src = '';
        document.body.style.overflow = '';
    }

    // Click gallery items to open lightbox
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                openLightbox(img.src, img.alt);
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

});
