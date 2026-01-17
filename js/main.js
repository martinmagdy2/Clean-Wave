/**
 * كلين ويف - موقع خدمات التنظيف الاحترافية
 * Clean Wave - Professional Cleaning Services
 * Main JavaScript File
 */

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initPreloader();
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initCounterAnimation();
    initFAQ();
    initFormHandling();
    initBackToTop();
    initBackToTop();
    initLenis(); // Initialize Lenis Smooth Scroll
    initTestimonialsCarousel();
    // initSmoothScroll(); // Disable old custom smooth scroll if using Lenis for anchors
});

/**
 * Lenis Smooth Scroll Initialization
 */
function initLenis() {
    // Initialize Lenis
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    // Request Animation Frame loop
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Integrate with Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            lenis.scrollTo(this.getAttribute('href'), {
                offset: -80 // Header offset
            });
        });
    });
}

/**
 * Preloader
 */
function initPreloader() {
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }, 500);
    });
}

/**
 * Header Scroll Effect
 */
function initHeader() {
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function () {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollY = currentScrollY;
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';

            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * Scroll Animations (AOS-like)
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(function () {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Counter Animation
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(function () {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/**
 * FAQ Accordion
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function () {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

/**
 * Form Handling
 */
function initFormHandling() {
    const calculatorForm = document.getElementById('calculator-form');
    const serviceType = document.getElementById('serviceType');
    const areaInput = document.getElementById('area');
    const priceDisplay = document.getElementById('price-display');
    const calculatedPriceSpan = document.getElementById('calculated-price');
    // Get the container of the input to hide/show it
    const areaContainer = areaInput ? areaInput.closest('.form-group') : null;

    if (calculatorForm && serviceType && areaInput && areaContainer) {
        function calculate() {
            const selectedOption = serviceType.options[serviceType.selectedIndex];
            if (!selectedOption.value) {
                priceDisplay.classList.add('hidden');
                priceDisplay.style.display = 'none';
                return;
            }

            const pricePerUnit = parseFloat(selectedOption.getAttribute('data-price')) || 0;
            const showInput = selectedOption.getAttribute('data-show-input') === 'true';

            // Toggle input visibility
            if (showInput) {
                areaContainer.style.display = 'block';
                areaInput.required = true;
            } else {
                areaContainer.style.display = 'none';
                areaInput.required = false;
                areaInput.value = ''; // Clear value when hidden
            }

            // Calculate functionality
            let total = 0;
            let displayText = '';

            if (showInput) {
                const quantity = parseFloat(areaInput.value) || 0;
                if (quantity > 0) {
                    total = pricePerUnit * quantity;
                    displayText = total;
                }
            } else {
                // Fixed/Starting price
                total = pricePerUnit;
                displayText = pricePerUnit; // Or "Starting from " + pricePerUnit
            }

            if (total > 0 && displayText !== '') {
                calculatedPriceSpan.textContent = displayText;
                priceDisplay.classList.remove('hidden');
                priceDisplay.style.display = 'block';
            } else {
                priceDisplay.classList.add('hidden');
                priceDisplay.style.display = 'none';
            }
        }

        serviceType.addEventListener('change', calculate);
        areaInput.addEventListener('input', calculate);
    }
}

/**
 * Toast Notification
 */
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(function () {
        toast.classList.remove('show');
    }, 4000);
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Update Active Navigation on Scroll
 */
document.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/**
 * Parallax Effect for Hero Section
 */
window.addEventListener('scroll', function () {
    const scrolled = window.scrollY;
    const heroShapes = document.querySelectorAll('.hero-shape');

    heroShapes.forEach((shape, index) => {
        const speed = 0.1 + (index * 0.05);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

/**
 * Input Focus Animation
 */
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function () {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

/**
 * Service Card Hover Effect
 */
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        const icon = this.querySelector('.service-icon i');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });

    card.addEventListener('mouseleave', function () {
        const icon = this.querySelector('.service-icon i');
        if (icon) {
            icon.style.transform = '';
        }
    });
});

/**
 * Lazy Load Images
 */
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

/**
 * Console Message
 */
console.log('%c🧹 كلين ويف', 'font-size: 24px; font-weight: bold; color: #3873c2;');
console.log('%cمعيار أعلى للنظافة', 'font-size: 14px; color: #6ecfe1;');
console.log('%cClean Wave - Professional Cleaning Services', 'font-size: 12px; color: #5a6a7e;');

/**
 * Testimonials Carousel (Swiper)
 */
function initTestimonialsCarousel() {
    const swiperEl = document.querySelector('.testimonials-swiper');
    if (!swiperEl) return;

    new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        centeredSlides: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                centeredSlides: false,
            },
            1024: {
                slidesPerView: 3,
                centeredSlides: false,
            },
        },
    });
}
