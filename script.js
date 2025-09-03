// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initPortfolioModal();
    initContactForm();
    initSmoothScrolling();
    initParallaxEffects();
    initStaggeredAnimations();
});

// Navigation Functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active nav link highlighting
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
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
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animatedElements = [
        { selector: '.section-title', class: 'fade-in' },
        { selector: '.about-text', class: 'slide-in-left' },
        { selector: '.about-image', class: 'slide-in-right' },
        { selector: '.value-card', class: 'fade-in' },
        { selector: '.service-card', class: 'fade-in' },
        { selector: '.portfolio-item', class: 'fade-in' },
        { selector: '.contact-form', class: 'slide-in-left' },
        { selector: '.contact-info', class: 'slide-in-right' }
    ];

    animatedElements.forEach(({ selector, class: animationClass }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            element.classList.add(animationClass);
            observer.observe(element);
        });
    });
}

// Staggered Animations
function initStaggeredAnimations() {
    const staggerGroups = [
        '.value-card',
        '.service-card',
        '.portfolio-item'
    ];

    staggerGroups.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add('stagger-animation');
            element.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    // Observe staggered elements
    const staggerObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.stagger-animation').forEach(element => {
        staggerObserver.observe(element);
    });
}

// Portfolio Modal
function initPortfolioModal() {
    const modal = document.getElementById('portfolio-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalImage = document.getElementById('modal-image');
    const closeBtn = document.querySelector('.close');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Portfolio data with image paths
    const portfolioData = [
        {
            title: 'Cultural Campaign',
            description: 'A comprehensive brand storytelling campaign celebrating African heritage through modern digital media. This project involved creating visual narratives that bridge traditional culture with contemporary expression, reaching over 100K community members across social platforms.',
            image: 'images/cultural campaign.jpg'
        },
        {
            title: 'Art Direction',
            description: 'Complete visual identity development for a creative collective focused on Afrocentric art. The project included logo design, brand guidelines, and a cohesive visual system that reflects bold, authentic cultural expression while maintaining professional polish.',
            image: 'images/art direction.jpg'
        },
        {
            title: 'Content Strategy',
            description: 'Strategic social media campaign for a major cultural event, featuring dynamic content creation, community engagement tactics, and storytelling that amplified African voices and perspectives. The campaign achieved 300% increase in engagement.',
            image: 'images/content strategy.jpg'
        },
        {
            title: 'Creative Production',
            description: 'Multimedia experience design for a community cultural space, incorporating interactive installations, digital storytelling, and immersive environments that celebrate African diaspora creativity and foster community connection.',
            image: 'images/creative production.jpg'
        },
        {
            title: 'Brand Development',
            description: 'Complete organizational rebrand for a cultural institution, including strategic positioning, visual identity, messaging framework, and implementation across all touchpoints. The rebrand increased community engagement by 250%.',
            image: 'images/brand development.jpg'
        },
        {
            title: 'Storytelling Project',
            description: 'Documentary series exploring African diaspora experiences through personal narratives, cultural traditions, and contemporary perspectives. The project features intimate storytelling that honors heritage while embracing modern identity.',
            image: 'images/project storytelling.jpg'
        }
    ];

    // Add click events to portfolio items
    portfolioItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const data = portfolioData[index];
            modalTitle.textContent = data.title;
            modalDescription.textContent = data.description;
            
            // Update modal image
            modalImage.innerHTML = `<img src="${data.image}" alt="${data.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">`;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal events
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contact-form');
    const inputs = form.querySelectorAll('input, textarea');
    const submitButton = form.querySelector('.submit-button');

    // Add focus animations to form fields
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // Simple validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        setTimeout(() => {
            showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
            form.reset();
            submitButton.textContent = 'Send Message';
            submitButton.disabled = false;
            
            // Remove focused classes
            inputs.forEach(input => {
                input.parentElement.classList.remove('focused');
            });
        }, 2000);
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '3000',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease',
            backgroundColor: type === 'success' ? '#00695C' : '#D32F2F'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Interactive Hover Effects
document.addEventListener('DOMContentLoaded', function() {
    // Add cursor following effect for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // Add pulse animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.style.boxShadow = '0 15px 40px rgba(255, 179, 0, 0.6)';
            setTimeout(() => {
                ctaButton.style.boxShadow = '0 10px 30px rgba(255, 179, 0, 0.3)';
            }, 1000);
        }, 3000);
    }

    // Add floating animation to value icons
    const valueIcons = document.querySelectorAll('.value-icon');
    valueIcons.forEach((icon, index) => {
        icon.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
    });

    // Add CSS for floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScrollHandler = throttle(function() {
    // Any scroll-based animations can be added here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded class for any loading animations
    const style = document.createElement('style');
    style.textContent = `
        body:not(.loaded) {
            overflow: hidden;
        }
        
        body:not(.loaded)::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #D32F2F 0%, #7B1FA2 50%, #00695C 100%);
            z-index: 9999;
            transition: opacity 0.5s ease;
        }
        
        body.loaded::before {
            opacity: 0;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
});

// Add dynamic gradient animation to hero background
function initDynamicGradients() {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        let gradientPosition = 0;
        
        setInterval(() => {
            gradientPosition += 1;
            heroBackground.style.backgroundPosition = `${gradientPosition}% 50%`;
        }, 50);
    }
}

// Initialize dynamic effects
document.addEventListener('DOMContentLoaded', initDynamicGradients);

// Add intersection observer for better performance
const createObserver = (callback, options = {}) => {
    const defaultOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    return new IntersectionObserver(callback, { ...defaultOptions, ...options });
};

// Export functions for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initPortfolioModal,
        initContactForm,
        initSmoothScrolling,
        initParallaxEffects,
        throttle
    };
}