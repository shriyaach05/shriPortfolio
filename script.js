// ===================================
// CREATIVE PORTFOLIO JAVASCRIPT
// ===================================

// ===================================
// THEME TOGGLE (Dark/Light Mode)
// ===================================

const themeToggle = document.getElementById('themeToggle');
const icon = themeToggle.querySelector('i');
let currentTheme = 'light';

function setTheme(theme) {
    currentTheme = theme;
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// ===================================
// TYPING ANIMATION EFFECT
// ===================================

const typedWordsElement = document.querySelector('.typed-words');
const words = ['Web Developer', 'UI/UX Enthusiast', 'Creative Designer', 'Problem Solver'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWords() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        // Remove character
        typedWordsElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeWords, 500);
            return;
        }
    } else {
        // Add character
        typedWordsElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeWords, 2000);
            return;
        }
    }
    
    const typeSpeed = isDeleting ? 50 : 100;
    setTimeout(typeWords, typeSpeed);
}

// Start typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeWords, 1000);
});

// ===================================
// SMOOTH SCROLLING FOR NAVIGATION
// ===================================

const navLinks = document.querySelectorAll('.nav-links a, .hero-buttons a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle internal links (starting with #)
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// PROJECT LINKS WITH ALERTS
// ===================================

const projectLinks = document.querySelectorAll('.project-link-btn');

projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectName = link.getAttribute('data-project');
        
        alert(`🚀 ${projectName}\n\nThis is a demo portfolio. In your actual portfolio, this would link to:\n• Live project demo\n• GitHub repository\n• Case study or detailed documentation\n\nReplace these demo links with your real project URLs!`);
    });
});

// ===================================
// GITHUB BUTTON ALERTS
// ===================================

const githubButtons = document.querySelectorAll('.project-github-btn');

githubButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        alert('📂 GitHub Repository\n\nThis would link to your GitHub repository for this project.\n\nExample: https://github.com/shriyaacharya/project-name');
    });
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.message) {
            alert('⚠️ Please fill in all fields!');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('⚠️ Please enter a valid email address!');
            return;
        }
        
        // Success message (In production, you'd send this to a backend)
        alert(`✅ Thank you, ${formData.name}!\n\nYour message has been received. I'll get back to you at ${formData.email} soon!\n\n📝 Message: "${formData.message}"\n\nNote: This is a demo. In production, integrate with a backend service like EmailJS, Formspree, or your own API.`);
        
        // Reset form
        contactForm.reset();
        
        // In production, you would send data to backend:
        /*
        fetch('your-api-endpoint', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            alert('Message sent successfully!');
            contactForm.reset();
        })
        .catch(error => {
            alert('Error sending message. Please try again.');
        });
        */
    });
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

// Create observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
const animatedElements = document.querySelectorAll('[data-aos]');

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ===================================
// SKILL BAR ANIMATIONS
// ===================================

const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ===================================
// MOBILE MENU TOGGLE
// ===================================

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close menu when clicking a link
    const mobileNavLinks = navLinksContainer.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = mobileMenuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// ===================================
// CURSOR EFFECT (Optional Enhancement)
// ===================================

const cursor = document.createElement('div');
cursor.className = 'custom-cursor';
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: rgba(37, 99, 235, 0.5);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    display: none;
`;

document.body.appendChild(cursor);

// Only show custom cursor on desktop
if (window.innerWidth > 768) {
    cursor.style.display = 'block';
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Enlarge cursor on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
        });
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c👋 Hey there, curious developer!', 'color: #2563eb; font-size: 24px; font-weight: bold;');
console.log('%c🚀 Welcome to my portfolio!', 'color: #3b82f6; font-size: 16px;');
console.log('%c💼 Interested in working together?', 'color: #60a5fa; font-size: 14px;');
console.log('%c📧 Reach out: shriya.acharya@email.com', 'color: #6b7280; font-size: 14px;');
console.log('%c⭐ Star my GitHub repos if you like my work!', 'color: #2563eb; font-size: 14px;');

// ===================================
// PERFORMANCE MONITORING
// ===================================

window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                    window.performance.timing.navigationStart;
    console.log(`%c⚡ Page loaded in ${loadTime}ms`, 'color: #10b981; font-size: 12px;');
    
    // Log viewport dimensions
    console.log(`%c📱 Viewport: ${window.innerWidth}x${window.innerHeight}`, 'color: #8b5cf6; font-size: 12px;');
});

// ===================================
// PARALLAX EFFECT ON HERO SECTION
// ===================================

const heroSection = document.querySelector('.hero-section');

if (heroSection && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (scrolled < window.innerHeight) {
            heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            heroSection.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
}

// ===================================
// DYNAMIC YEAR IN FOOTER
// ===================================

const footerYear = document.querySelector('.footer-content .copyright');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} All rights reserved.`;
}

// ===================================
// ACTIVE NAV LINK HIGHLIGHTING
// ===================================

const sections = document.querySelectorAll('.section, .hero-section');
const navLinksArray = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// PREVENT ANIMATIONS ON PAGE LOAD
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Remove no-js class if JavaScript is enabled
    document.body.classList.remove('no-js');
    
    // Add loaded class for animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ===================================
// KEYBOARD NAVIGATION SUPPORT
// ===================================

document.addEventListener('keydown', (e) => {
    // Press 'T' to toggle theme
    if (e.key === 't' || e.key === 'T') {
        if (!e.target.matches('input, textarea')) {
            themeToggle.click();
        }
    }
    
    // Press 'H' to go to top
    if (e.key === 'h' || e.key === 'H') {
        if (!e.target.matches('input, textarea')) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
});

console.log('%c⌨️ Keyboard shortcuts: T (toggle theme) | H (home)', 'color: #8b5cf6; font-size: 12px;');
