/* ==========================================================================
   songzejiancai.com — Main JS
   Navigation, year updates, form handling, mobile menu
   ========================================================================== */

(function () {
    'use strict';

    /* ----- Year Auto-Update ----- */
    const yearEls = document.querySelectorAll('#year');
    const year = new Date().getFullYear();
    yearEls.forEach(el => { el.textContent = year; });

    /* ----- Sticky Header on Scroll ----- */
    const header = document.getElementById('site-header');
    if (header) {
        const onScroll = () => {
            if (window.scrollY > 40) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ----- Mobile Nav Toggle ----- */
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.querySelector('.primary-nav');
    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = primaryNav.classList.toggle('mobile-open');
            navToggle.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close mobile nav when clicking a link
        primaryNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                primaryNav.classList.remove('mobile-open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    /* ----- Smooth Scroll for in-page anchors ----- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const y = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });

    /* ----- Counter Animation ----- */
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-counter'), 10);
                    animateCounter(el, target);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => counterObserver.observe(c));
    }

    function animateCounter(el, target) {
        const duration = 1800;
        const startTime = performance.now();
        const startValue = 0;

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startValue + (target - startValue) * eased);
            el.textContent = current.toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target.toLocaleString();
        }
        requestAnimationFrame(update);
    }

    /* ----- Contact Form (Contact page) ----- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            console.log('Contact submission:', data);

            const status = document.getElementById('form-status');
            if (status) {
                status.textContent = '✓ Thank you — your message has been received. We will respond within 2 business days.';
                status.classList.add('success');
                status.style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    status.style.display = 'none';
                    status.classList.remove('success');
                }, 8000);
            }
        });
    }

    /* ----- Newsletter form (if present) ----- */
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            if (!input) return;
            const status = form.querySelector('.newsletter-status');
            if (status) {
                status.textContent = '✓ Subscribed. Check your inbox for confirmation.';
                status.classList.add('success');
                status.style.display = 'block';
                form.reset();
                setTimeout(() => {
                    status.style.display = 'none';
                    status.classList.remove('success');
                }, 5000);
            }
        });
    });

    /* ----- Mouse-follow glow on capability tiles ----- */
    document.querySelectorAll('.capability-tile').forEach(tile => {
        tile.addEventListener('mousemove', (e) => {
            const rect = tile.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            tile.style.setProperty('--mouse-x', `${x}%`);
            tile.style.setProperty('--mouse-y', `${y}%`);
        });
    });

    /* ----- Tilt effect on cards ----- */
    document.querySelectorAll('.tilt-on-hover').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const tiltX = (y - 0.5) * 8;
            const tiltY = (x - 0.5) * -8;
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* ----- Page transition (fade in on load) ----- */
    document.body.classList.add('page-transition');

    /* ----- Console branding ----- */
    console.log('%c songzejiancai.com ', 'background: linear-gradient(135deg,#00e5ff,#7c4dff,#ff1744); color:#fff; padding: 8px 16px; font-weight: 700; font-size: 14px; border-radius: 4px;');
    console.log('%c Privacy-first · Procedural · Crafted in Virginia ', 'color: #00e5ff; font-family: monospace;');

})();