document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');

    // 1-second delay for loader
    setTimeout(() => {
        loader.style.transition = 'opacity 0.6s ease';
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            checkReveal(); // Trigger first reveal
        }, 600);
    }, 1000);

    // Scroll Reveal Intersection Observer
    const checkReveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach(el => observer.observe(el));
    };

    window.addEventListener('scroll', checkReveal);
});