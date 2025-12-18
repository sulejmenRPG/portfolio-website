/**
 * МеталТруб - Industrial Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.fullscreen-section');
    const sideDots = document.querySelectorAll('.side-dot');

    // Set background images from data attributes
    sections.forEach(section => {
        const bg = section.dataset.bg;
        if (bg) {
            section.querySelector('.section-bg').style.backgroundImage = `url(${bg})`;
        }
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Side navigation active state
    const updateActiveSection = () => {
        let currentSection = null;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                currentSection = section.id;
            }
        });

        if (currentSection) {
            sideDots.forEach(dot => {
                dot.classList.remove('active');
                if (dot.dataset.section === currentSection) {
                    dot.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();

    // Parallax effect on scroll
    const handleParallax = () => {
        sections.forEach(section => {
            const bg = section.querySelector('.section-bg');
            const rect = section.getBoundingClientRect();
            const scrollPercent = rect.top / window.innerHeight;

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                bg.style.transform = `translateY(${scrollPercent * 50}px) scale(1.1)`;
            }
        });
    };

    window.addEventListener('scroll', handleParallax);
    handleParallax();

    // Form submission
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Отправлено ✓';
            btn.style.background = '#22c55e';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                form.reset();
            }, 3000);
        });
    }

    // Fade in sections on scroll
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2
    });

    document.querySelectorAll('.section-text, .hero-intro, .contact-wrapper').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        revealObserver.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .section-text.visible,
        .hero-intro.visible,
        .contact-wrapper.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
