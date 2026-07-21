/* ==========================================================================
   songzejiancai.com — Animation Engine
   Intersection observer, scroll-triggered reveals
   ========================================================================== */

(function () {
    'use strict';

    /* ----- Reveal on Scroll ----- */
    const animatedEls = document.querySelectorAll('[data-animate], .reveal-up');
    if (!animatedEls.length) return;

    if (!('IntersectionObserver' in window)) {
        // Fallback: show all immediately
        animatedEls.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    animatedEls.forEach(el => observer.observe(el));

    /* ----- Parallax Hero Elements ----- */
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');
    const heroContent = document.querySelector('.hero-content');
    const heroGrid = document.querySelector('.hero-grid-bg');

    if (hero && heroVisual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                const heroHeight = hero.offsetHeight;
                if (scrolled < heroHeight) {
                    const rate = scrolled / heroHeight;
                    if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    if (heroVisual) heroVisual.style.transform = `translateY(${scrolled * -0.15}px)`;
                    if (heroGrid) heroGrid.style.transform = `translateY(${scrolled * 0.2}px)`;
                }
                ticking = false;
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ----- Hero visual counter-tilt ----- */
    if (heroVisual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const visualRect = () => heroVisual.getBoundingClientRect();
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = visualRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotY = (x - 0.5) * 12;
            const rotX = (y - 0.5) * -8;
            heroVisual.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        });
        heroVisual.addEventListener('mouseleave', () => {
            heroVisual.style.transform = '';
        });
    }

    /* ----- Capability tile number ticker ----- */
    const tileNums = document.querySelectorAll('.tile-num');
    if (tileNums.length && 'IntersectionObserver' in window) {
        const tileObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('counter-active');
                    setTimeout(() => entry.target.classList.remove('counter-active'), 800);
                    tileObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        tileNums.forEach(n => tileObserver.observe(n));
    }

    /* ----- Step number reveal ----- */
    document.querySelectorAll('.step-num').forEach(el => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    el.style.transform = 'scale(1)';
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        el.style.transform = 'scale(0.6)';
        el.style.transition = 'transform 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
        observer.observe(el);
    });

    /* ----- Marquee pause on hover ----- */
    document.querySelectorAll('.marquee').forEach(marquee => {
        const track = marquee.querySelector('.marquee-track');
        if (!track) return;
        marquee.addEventListener('mouseenter', () => {
            track.style.animationPlayState = 'paused';
        });
        marquee.addEventListener('mouseleave', () => {
            track.style.animationPlayState = 'running';
        });
    });

    /* ----- Hero badge dot pulse on visibility ----- */
    const badge = document.querySelector('.badge-dot');
    if (badge) {
        let visible = false;
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !visible) {
                    visible = true;
                    badge.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.1 });
        observer.observe(badge);
    }

    /* ----- Custom cursor glow (desktop) ----- */
    if (!('ontouchstart' in window) && window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        cursor.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 229, 255, 0.08), transparent 60%);
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s ease;
            opacity: 0;
        `;
        document.body.appendChild(cursor);

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
    }

    /* ----- Section glow that follows scroll ----- */
    document.querySelectorAll('[data-animate="scale-in"]').forEach(el => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.2 });
        observer.observe(el);
    });

})();