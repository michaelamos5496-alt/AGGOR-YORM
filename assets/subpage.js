// Aggor Yorm sub-pages: cursor, smooth scrolling and scroll entrances.
// Loaded after GSAP, ScrollTrigger and Lenis; degrades to a static page without them.
(function () {
    const $$ = (s) => Array.from(document.querySelectorAll(s));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cursor
    const cursor = document.getElementById('cursor');
    if (cursor && window.matchMedia('(hover: hover)').matches) {
        let x = -100, y = -100, cx = x, cy = y;
        window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
        (function loop() {
            cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
            cursor.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
            requestAnimationFrame(loop);
        })();
        document.addEventListener('pointerover', (e) => { if (e.target.closest('a, button, [data-hover]')) cursor.classList.add('grow'); });
        document.addEventListener('pointerout', (e) => { if (e.target.closest('a, button, [data-hover]')) cursor.classList.remove('grow'); });
    } else if (cursor) { cursor.remove(); }

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        document.documentElement.classList.remove('js');
        return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (reduced) return;

    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        window.__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    $$('.reveal-up').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true }
        });
    });

    const mark = document.querySelector('.site-foot .megamark');
    if (mark) {
        gsap.from(mark, { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.site-foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    }
    window.addEventListener('load', () => ScrollTrigger.refresh());
})();
