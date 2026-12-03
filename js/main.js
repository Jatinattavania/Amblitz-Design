/* ============================================
   AMBLITZ DESIGN - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    // Header and menu live in a component; components.js calls these again once it loads.
    window.initHeader();
    window.initMobileMenu();
    initHeroCarousel();
    initScrollAnimations();
    initCounters();
    initTestimonialSlider();
    initProjectFilters();
    initGalleryLightbox();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================
   HEADER — solid background once the page scrolls
   ============================================ */
window.initHeader = function () {
    const header = document.querySelector('.site-header');
    if (!header || header.dataset.ready) { return; }
    header.dataset.ready = 'true';

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
    window.addEventListener('scroll', update, { passive: true });
    update();
};

/* ============================================
   MOBILE MENU — full-screen overlay
   ============================================ */
window.initMobileMenu = function () {
    const toggle = document.querySelector('.nav-toggle');
    const overlay = document.querySelector('.menu-overlay');
    if (!toggle || !overlay || toggle.dataset.ready) { return; }
    toggle.dataset.ready = 'true';

    const setOpen = open => {
        document.body.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        overlay.setAttribute('aria-hidden', String(!open));
    };

    toggle.addEventListener('click', () => {
        setOpen(!document.body.classList.contains('menu-open'));
    });

    overlay.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { setOpen(false); }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) { setOpen(false); }
    });
};

/* ============================================
   HERO CAROUSEL — cross-fading images
   ============================================ */
function initHeroCarousel() {
    const root = document.querySelector('[data-hero-carousel]');
    if (!root) { return; }

    const slides = root.querySelectorAll('.hero__slide');
    const bars = root.querySelectorAll('.hero__progress span');
    const progress = root.querySelector('.hero__progress');

    if (slides.length < 2 || prefersReducedMotion) {
        if (progress) { progress.remove(); }
        return;
    }

    let index = 0;

    const show = i => {
        index = i % slides.length;
        slides.forEach((slide, n) => slide.classList.toggle('is-active', n === index));
        bars.forEach((bar, n) => {
            bar.classList.remove('is-active');
            if (n === index) {
                void bar.offsetWidth; // restart the fill animation
                bar.classList.add('is-active');
            }
        });
    };

    setInterval(() => show(index + 1), 5500);
}

/* ============================================
   SCROLL REVEAL
   Exposed so pages that render content later can reveal it.
   ============================================ */
window.initScrollAnimations = initScrollAnimations;

function initScrollAnimations(root = document) {
    const elements = root.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (elements.length === 0) { return; }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) { return; }
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || 0, 10);
            if (delay) { el.style.transitionDelay = `${delay}ms`; }
            el.classList.add('is-visible');
            observer.unobserve(el);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
}

/* ============================================
   FIGURE COUNTERS
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    if (counters.length === 0) { return; }

    const render = (el, value) => {
        el.textContent = value + (el.dataset.suffix || '');
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        counters.forEach(el => render(el, el.dataset.target));
        return;
    }

    const animate = el => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 2200;
        const start = performance.now();

        const tick = now => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            render(el, Math.round(target * eased));
            if (progress < 1) { requestAnimationFrame(tick); }
        };

        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) { return; }
            animate(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.6 });

    counters.forEach(el => {
        render(el, 0);
        observer.observe(el);
    });
}

/* ============================================
   TESTIMONIAL SLIDER
   ============================================ */
function initTestimonialSlider() {
    const slider = document.querySelector('[data-slider]');
    if (!slider) { return; }

    const slides = slider.querySelectorAll('.quote');
    const current = document.querySelector('[data-slide-current]');
    const prev = document.querySelector('[data-slide-prev]');
    const next = document.querySelector('[data-slide-next]');
    if (slides.length <= 1) { return; }

    let index = 0;
    let timer;

    const pad = n => String(n).padStart(2, '0');

    const show = i => {
        index = (i + slides.length) % slides.length;
        slides.forEach((slide, n) => slide.classList.toggle('is-active', n === index));
        if (current) { current.textContent = pad(index + 1); }
    };

    const start = () => {
        if (prefersReducedMotion) { return; }
        stop();
        timer = setInterval(() => show(index + 1), 7000);
    };

    const stop = () => clearInterval(timer);

    if (prev) { prev.addEventListener('click', () => { show(index - 1); start(); }); }
    if (next) { next.addEventListener('click', () => { show(index + 1); start(); }); }

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);

    show(0);
    start();
}

/* ============================================
   PROJECT FILTERS
   ============================================ */
function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const grid = document.querySelector('.work-grid');
    if (buttons.length === 0 || !grid) { return; }

    const cards = grid.querySelectorAll('.work-card');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) { return; }

            buttons.forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-pressed', String(b === btn));
            });

            const filter = btn.dataset.filter;
            grid.classList.add('is-filtering');

            setTimeout(() => {
                cards.forEach(card => {
                    const match = filter === 'all' || card.dataset.category === filter;
                    card.classList.toggle('is-hidden', !match);
                    if (match) { card.classList.add('is-visible'); }
                });
                grid.classList.remove('is-filtering');
            }, 350);
        });
    });
}

/* ============================================
   GALLERY LIGHTBOX
   ============================================ */
function initGalleryLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) { return; }

    const img = lightbox.querySelector('.lightbox__img');
    const count = lightbox.querySelector('.lightbox__count');
    const title = lightbox.querySelector('.lightbox__title');
    const closeBtn = lightbox.querySelector('.lightbox__close');
    const prevBtn = lightbox.querySelector('.lightbox__prev');
    const nextBtn = lightbox.querySelector('.lightbox__next');

    // Items are read on each open, so galleries rendered after load are included
    const collect = () => Array.from(document.querySelectorAll('.masonry__item'));
    let images = [];

    let index = 0;
    let lastFocus = null;
    const pad = n => String(n).padStart(2, '0');

    const show = i => {
        index = (i + images.length) % images.length;
        img.classList.add('is-loading');
        img.onload = () => img.classList.remove('is-loading');
        img.src = images[index].src;
        img.alt = images[index].alt;
        count.textContent = `${pad(index + 1)} / ${pad(images.length)}`;
        title.textContent = images[index].alt;
    };

    const open = i => {
        lastFocus = document.activeElement;
        show(i);
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lightbox-open');
        closeBtn.focus();
    };

    const close = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('lightbox-open');
        if (lastFocus) { lastFocus.focus(); }
    };

    document.addEventListener('click', e => {
        const item = e.target.closest('.masonry__item');
        if (!item) { return; }
        const items = collect();
        images = items.map(el => {
            const source = el.querySelector('img');
            return {
                // Request a larger rendition for the full-screen view
                src: source.src.replace(/([?&])w=\d+/, '$1w=1800'),
                alt: source.alt
            };
        });
        open(items.indexOf(item));
    });
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => show(index - 1));
    nextBtn.addEventListener('click', () => show(index + 1));

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox || e.target.classList.contains('lightbox__figure')) { close(); }
    });

    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('active')) { return; }
        if (e.key === 'Escape') { close(); }
        if (e.key === 'ArrowLeft') { show(index - 1); }
        if (e.key === 'ArrowRight') { show(index + 1); }
    });
}
