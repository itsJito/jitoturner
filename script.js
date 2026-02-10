// ================================
// VEIN - JavaScript Interactions
// ================================

document.addEventListener('DOMContentLoaded', function() {
    // ================================
    // NAVIGATION
    // ================================
    
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // ================================
    // SMOOTH SCROLL
    // ================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ================================
    // SCROLL ANIMATIONS
    // ================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections for scroll animations
    const animatedElements = document.querySelectorAll(`
        .philosophy-card,
        .service-item,
        .pillar-card,
        .type-card,
        .subsidiary-card,
        .doctrine-article,
        .info-block
    `);
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ================================
    // PARALLAX EFFECT
    // ================================
    
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }
    
    // ================================
    // CONTACT FORM
    // ================================
    
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                entity: document.getElementById('entity').value,
                inquiryType: document.getElementById('inquiry-type').value,
                message: document.getElementById('message').value,
                doctrine: document.getElementById('doctrine').checked
            };
            
            // Validate
            if (!formData.name || !formData.email || !formData.inquiryType || !formData.message) {
                alert('Please complete all required fields.');
                return;
            }
            
            if (!formData.doctrine) {
                alert('You must acknowledge alignment with the Vein Doctrine to proceed.');
                return;
            }
            
            // Simulate form submission
            console.log('Form submitted:', formData);
            
            // Show success message
            contactForm.style.display = 'none';
            formSuccess.classList.add('active');
            
            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // In a real implementation, you would send this data to a server:
            /*
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                contactForm.style.display = 'none';
                formSuccess.classList.add('active');
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
            */
        });
    }
    
    // ================================
    // CURSOR ENHANCEMENT (Desktop only)
    // ================================
    
    if (window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            width: 40px;
            height: 40px;
            border: 2px solid rgba(212, 175, 55, 0.5);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10000;
            transition: all 0.15s ease;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(cursor);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 20 + 'px';
            cursor.style.top = e.clientY - 20 + 'px';
        });
        
        // Scale cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.borderColor = 'rgba(230, 57, 70, 0.8)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = 'rgba(212, 175, 55, 0.5)';
            });
        });
    }
    
    // ================================
    // PAGE LOAD ANIMATION
    // ================================
    
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // ================================
    // LAZY LOAD IMAGES
    // ================================
    
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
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
    
    // ================================
    // TYPING EFFECT (Optional Enhancement)
    // ================================
    
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Apply typing effect to specific elements if desired
    // Example: typeWriter(document.querySelector('.hero-title .line'), 'VEIN', 100);
    
    // ================================
    // SCROLL PROGRESS INDICATOR
    // ================================
    
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--accent-gold), var(--accent-red));
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
    
    // ================================
    // EASTER EGG - Konami Code
    // ================================
    
    let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    function activateEasterEgg() {
        // Create Roman columns effect
        const columns = 5;
        for (let i = 0; i < columns; i++) {
            const column = document.createElement('div');
            column.style.cssText = `
                position: fixed;
                top: -100%;
                left: ${(i / columns) * 100}%;
                width: ${100 / columns}%;
                height: 100%;
                background: linear-gradient(180deg, transparent, rgba(212, 175, 55, 0.1), transparent);
                animation: columnFall 2s ease-out forwards;
                z-index: 9998;
                pointer-events: none;
            `;
            document.body.appendChild(column);
            
            setTimeout(() => {
                column.remove();
            }, 2000);
        }
        
        // Add confetti-like particles
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createParticle();
            }, i * 20);
        }
        
        console.log('🏛️ VEIN EMPIRE ACTIVATED - Virtus et Excellentia 🏛️');
    }
    
    function createParticle() {
        const particle = document.createElement('div');
        const size = Math.random() * 10 + 5;
        particle.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            background: ${Math.random() > 0.5 ? 'var(--accent-gold)' : 'var(--accent-red)'};
            border-radius: 50%;
            animation: particleFall ${Math.random() * 2 + 2}s linear forwards;
            z-index: 9998;
            pointer-events: none;
        `;
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 4000);
    }
    
    // Add keyframe animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes columnFall {
            to {
                top: 100%;
            }
        }
        
        @keyframes particleFall {
            to {
                top: 100%;
                opacity: 0;
                transform: rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // ================================
    // PERFORMANCE OPTIMIZATION
    // ================================
    
    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Apply debounce to scroll-heavy functions if needed
    // Example: window.addEventListener('scroll', debounce(yourFunction, 100));
    
});

// ================================
// UTILITY FUNCTIONS
// ================================

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Get random integer
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Console message
console.log(`
╔════════════════════════════════════════╗
║                                        ║
║            VEIN EMPIRE                 ║
║   Architects of the New Renaissance    ║
║                                        ║
║        Virtus et Excellentia           ║
║                                        ║
╚════════════════════════════════════════╝
`);
