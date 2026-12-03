const nav = document.querySelector('.nav');
const toggle = document.querySelector('.mobile-toggle');
const links = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (nav) {
        nav.classList.toggle('scrolled', scrollY > 30);
    }
}, { passive: true });

if (toggle && links) {
    toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            links.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

const els = document.querySelectorAll('.reveal');

if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(x => x.classList.add('visible'));
} else {
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    els.forEach(x => io.observe(x));
}