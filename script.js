document.addEventListener('DOMContentLoaded', () => {
    // 1. Skill Bar Animation Logic
    const skillBars = document.querySelectorAll('.skill-bar');
    const aboutSection = document.getElementById('about');

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the section is visible
    };

    const animateSkillBars = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When the about section comes into view, animate the bars
                skillBars.forEach(bar => {
                    const level = bar.getAttribute('data-level');
                    bar.style.width = level;
                });
                // Stop observing once animation is complete
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(animateSkillBars, observerOptions);

    if (aboutSection) {
        observer.observe(aboutSection);
    }


    // 2. Simple Active Navigation Link (Highlights the current section in the navbar)
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // Offset for fixed navbar
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });
    });
});