document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initThemeToggle();
    initTypingEffect();
    initParticleBackground();
    initScrollAnimations();
    initStatsCounters();
    initTestimonialSlider();
    initContactForm();
});

/* ==========================================================================
   1. NAVIGATION & STICKY ACTIONS
   ========================================================================== */
function initNavbar() {
    const header = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Sticky Menu
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Back To Top Action Visibility
        if (window.scrollY > 600) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }

        // Dynamic Menu Node Highlighting
        let currentSection = "";
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Actions
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Collapse UI upon individual link selection
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ==========================================================================
   2. DARK / LIGHT MODAL DESIGN THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const icon = toggleBtn.querySelector('i');
    
    // Check system preference cache
    const cachedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (cachedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        icon.className = 'fas fa-sun';
    }

    toggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.replace('dark-theme', 'light-theme');
            icon.className = 'fas fa-sun';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            document.body.classList.replace('light-theme', 'dark-theme');
            icon.className = 'fas fa-moon';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });
}

/* ==========================================================================
   3. TYPING EFFECT ENGINE
   ========================================================================== */
function initTypingEffect() {
    const words = ["Software Engineer.", "Web Developer.", "Problem Solver."];
    const target = document.getElementById('typing-text');
    let wordIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    let explicitSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            target.textContent = currentWord.substring(0, letterIndex - 1);
            letterIndex--;
            explicitSpeed = 50;
        } else {
            target.textContent = currentWord.substring(0, letterIndex + 1);
            letterIndex++;
            explicitSpeed = 120;
        }

        if (!isDeleting && letterIndex === currentWord.length) {
            explicitSpeed = 2000; // Pause duration at completion
            isDeleting = true;
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            explicitSpeed = 500; // Breath break before typing next
        }

        setTimeout(type, explicitSpeed);
    }
    
    if(target) type();
}

/* ==========================================================================
   4. CANVAS PARTICLE SYSTEM ENGINE
   ========================================================================== */
function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const numberOfParticles = 45;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            const isDark = document.body.classList.contains('dark-theme');
            ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.08)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    init();
    animate();
}

/* ==========================================================================
   5. INTERSECTION OBSERVER FOR SCROLL REVEAL & SKILLS PROGRESS
   ========================================================================== */
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // If it's the skills section, animate progress bars
                if (entry.target.id === 'skills') {
                    const progressBars = entry.target.querySelectorAll('.progress-line span');
                    progressBars.forEach(bar => {
                        bar.style.width = bar.parentElement.previousElementSibling.querySelector('.skill-percentage').textContent;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   6. STATS NUMBERS INTERACTIVE COUNTER
   ========================================================================== */
function initStatsCounters() {
    const statsSection = document.getElementById('about');
    const counters = document.querySelectorAll('.stat-number');
    let started = false;

    const countObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !started) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const speed = target / 30; // standard step division normalization
                let count = 0;

                const updateCount = () => {
                    count += speed;
                    if (count < target) {
                        counter.textContent = Math.ceil(count) + "+";
                        setTimeout(updateCount, 40);
                    } else {
                        counter.textContent = target + "+";
                    }
                };
                updateCount();
            });
            started = true;
        }
    }, { threshold: 0.2 });

    if(statsSection) countObserver.observe(statsSection);
}

/* ==========================================================================
   7. TESTIMONIAL CAROUSEL SLIDER ENGINE
   ========================================================================== */
function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let currentIndex = 0;
    
    if(slides.length === 0) return;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        
        if (index >= slides.length) currentIndex = 0;
        else if (index < 0) currentIndex = slides.length - 1;
        else currentIndex = index;

        slides[currentIndex].classList.add('active');
    }

    nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
    prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));

    // Automated loop execution cycling
    setInterval(() => {
        showSlide(currentIndex + 1);
    }, 8000);
}

/* ==========================================================================
   8. CONTACT SUBMISSION MOCK PROCESSING
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('portfolio-form');
    if(!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Visual processing feedback animation trigger
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Message...";

        setTimeout(() => {
            alert(`Thank you, ${document.getElementById('name').value}! Your mock request was handled smoothly. (Ambrish will reach out directly via +91 8299360816)`);
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 1500);
    });
}