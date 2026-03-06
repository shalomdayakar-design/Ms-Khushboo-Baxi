document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            // Toggle hamburger animation (optional, logic can be added CSS)
            if (mobileMenu.classList.contains('active')) {
                mobileMenuBtn.children[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                mobileMenuBtn.children[1].style.opacity = '0';
                mobileMenuBtn.children[2].style.transform = 'rotate(-45deg) translate(7px, -8px)';
            } else {
                mobileMenuBtn.children[0].style.transform = 'none';
                mobileMenuBtn.children[1].style.opacity = '1';
                mobileMenuBtn.children[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.children[0].style.transform = 'none';
            mobileMenuBtn.children[1].style.opacity = '1';
            mobileMenuBtn.children[2].style.transform = 'none';
        });
    });

    // 2. Navbar Shrink on Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Simple fade-in animation on scroll using IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply animation classes to sections and cards
    const animatedElements = document.querySelectorAll('.section-title, .about-content, .service-card, .contact-info-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
