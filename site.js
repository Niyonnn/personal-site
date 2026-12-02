(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = [...document.querySelectorAll('.portfolio-section')];
    const links = [...document.querySelectorAll('nav ul a')];
    function updateNavigation() {
        document.querySelector('nav')?.classList.toggle('is-scrolled', window.scrollY > 24);
        if (!sections.length) return;
        const current = sections.filter(section => section.getBoundingClientRect().top <= 180).pop() || sections[0];
        links.forEach(link => {
            const active = link.hash === `#${current.id}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    let scheduled = false;
    window.addEventListener('scroll', () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { updateNavigation(); scheduled = false; });
    }, { passive: true });
    updateNavigation();
    if ('IntersectionObserver' in window && !reduced.matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }), { threshold: 0.08 });
        document.querySelectorAll('.section-heading, .work-card, .career-list article, .career-intro, .glass-card, .hero-text, .hero-image').forEach(element => {
            element.classList.add('reveal');
            observer.observe(element);
        });
    }
    const typing = document.getElementById('typing');
    if (typing) {
        const phrases = ['Full-Stack Developer.', 'Machine Learning Enthusiast.', 'Pasig City Scholar.', 'Problem Solver.'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingTimer;
        function type() {
            const phrase = phrases[phraseIndex];
            charIndex += isDeleting ? -1 : 1;
            typing.textContent = phrase.substring(0, charIndex);
            let delay = isDeleting ? 100 : 200;
            if (!isDeleting && charIndex === phrase.length) {
                isDeleting = true;
                delay = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 500;
            }
            typingTimer = setTimeout(type, delay);
        }
        function syncMotion() {
            clearTimeout(typingTimer);
            if (reduced.matches) typing.textContent = phrases[0];
            else {
                phraseIndex = 0;
                charIndex = 0;
                isDeleting = false;
                type();
            }
        }
        reduced.addEventListener('change', syncMotion);
        syncMotion();
    }
    document.querySelectorAll('a[target="_blank"]').forEach(link => link.rel = 'noopener noreferrer');
    document.querySelectorAll('.social-links a, .social-icons-contact a').forEach(link => {
        if (!link.getAttribute('aria-label')) link.setAttribute('aria-label', link.title || (link.href.includes('mailto:') ? 'Email' : new URL(link.href).hostname.replace('www.', '').split('.')[0]));
    });
})();
