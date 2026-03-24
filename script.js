/* ========================================
   CAESAR — Bespoke Tailoring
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

    /* --- Smooth scroll for nav links --- */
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

    /* --- Parallax effect on vision bg --- */
    const visionBg = document.querySelector('.vision-bg');
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        if (heroBg) {
            heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
        }
    }, { passive: true });

    /* --- Presentation Progress Bar --- */
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '3px';
    progressBar.style.background = 'var(--gold)';
    progressBar.style.zIndex = '99999';
    progressBar.style.transition = 'width 0.1s ease';
    progressBar.style.width = '0%';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    }, { passive: true });

    /* --- Keyboard Presentation Navigation & Fullscreen --- */
    const sections = Array.from(document.querySelectorAll('section'));

    document.addEventListener('keydown', (e) => {
        // Only trigger if not typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        if (e.key === 'ArrowDown' || e.key === ' ') {
            e.preventDefault();
            const scrollY = window.pageYOffset;
            let nextTarget = sections.find(sec => sec.offsetTop > scrollY + 100);
            if (nextTarget) {
                window.scrollTo({
                    top: nextTarget.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const scrollY = window.pageYOffset;
            let prevTarget = [...sections].reverse().find(sec => sec.offsetTop < scrollY - 100);
            if (prevTarget || scrollY < 100) {
                window.scrollTo({
                    top: prevTarget ? prevTarget.offsetTop - 80 : 0,
                    behavior: 'smooth'
                });
            }
        } else if (e.key === 'f' || e.key === 'F') {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(err => console.log(err));
            } else {
                if (document.exitFullscreen) document.exitFullscreen();
            }
        }
    });

    /* --- Video Modal (inline YouTube) --- */
    const videoModal = document.getElementById('videoModal');
    const videoIframe = document.getElementById('videoModalIframe');
    const videoClose = document.getElementById('videoModalClose');
    const videoBackdrop = document.getElementById('videoModalBackdrop');

    function openVideoModal(youtubeId) {
        videoIframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Force the iframe to stop playing by resetting the src immediately
        // and also removing it from the DOM briefly to kill the player instance
        const currentSrc = videoIframe.src;
        videoIframe.src = '';
        
        setTimeout(() => { 
             // We just keep it empty until it's opened again
        }, 350);
    }

    // Attach click handlers to all YouTube reference cards
    document.querySelectorAll('[data-youtube-id]').forEach(el => {
        el.addEventListener('click', () => {
            openVideoModal(el.dataset.youtubeId);
        });
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openVideoModal(el.dataset.youtubeId);
            }
        });
    });

    // Close modal
    if (videoClose) videoClose.addEventListener('click', closeVideoModal);
    if (videoBackdrop) videoBackdrop.addEventListener('click', closeVideoModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

});
