/**
 * scrollReveal.js
 * Lightweight, hardware-accelerated IntersectionObserver scroll reveal system.
 * Respects prefers-reduced-motion and triggers animations exactly once.
 * JSDOM and SSR safe.
 */

let observer = null;

export const initScrollReveal = (root = document) => {
    // If window is undefined or matchMedia is not supported, reveal immediately
    if (typeof window === 'undefined') {
        const elements = root.querySelectorAll('.reveal-on-scroll, [data-reveal]');
        elements.forEach(el => el.classList.add('is-revealed'));
        return;
    }

    // If user prefers reduced motion, reveal everything immediately
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const elements = root.querySelectorAll('.reveal-on-scroll, [data-reveal]');
        elements.forEach(el => el.classList.add('is-revealed'));
        return;
    }

    if (!('IntersectionObserver' in window)) {
        const elements = root.querySelectorAll('.reveal-on-scroll, [data-reveal]');
        elements.forEach(el => el.classList.add('is-revealed'));
        return;
    }

    if (!observer) {
        observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -40px 0px',
            threshold: 0.1
        });
    }

    const elements = root.querySelectorAll('.reveal-on-scroll, [data-reveal]');
    elements.forEach((el) => {
        if (el.hasAttribute('data-reveal-delay')) {
            const delay = el.getAttribute('data-reveal-delay');
            el.style.transitionDelay = `${delay}ms`;
        }
        observer.observe(el);
    });
};
