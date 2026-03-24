/* ========================================
   UNVEILING THE ARTIFACT — كشف الأثر
   Scroll Animations & Navigation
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
    const videoModalIframe = document.getElementById('videoModalIframe');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoModalBackdrop = document.getElementById('videoModalBackdrop');

    function openVideoModal(youtubeId) {
        if (!videoModal || !videoModalIframe) return;
        videoModalIframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (!videoModal || !videoModalIframe) return;
        videoModal.classList.remove('active');
        videoModalIframe.src = '';
        document.body.style.overflow = '';
    }

    // Attach click handlers to all YouTube video cards
    document.querySelectorAll('.video-link[data-youtube-id]').forEach(link => {
        link.addEventListener('click', () => {
            const youtubeId = link.getAttribute('data-youtube-id');
            if (youtubeId) openVideoModal(youtubeId);
        });
        link.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const youtubeId = link.getAttribute('data-youtube-id');
                if (youtubeId) openVideoModal(youtubeId);
            }
        });
    });

    if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
    if (videoModalBackdrop) videoModalBackdrop.addEventListener('click', closeVideoModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeVideoModal();
    });

    /* --- Re-process Instagram embeds --- */
    if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
    }

});
