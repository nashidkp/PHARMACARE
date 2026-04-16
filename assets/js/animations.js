document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.05, // Trigger faster
        rootMargin: '0px 0px -10px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.animate-title, .animate-card, .animate-product, .feature-item, .testimonial-card, .hero-content, .footer-col, .pulse-glow'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
