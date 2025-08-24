// DOM Elements - will be initialized after DOM loads
let navbar, navMenu, navToggle, navLinks, statNumbers, chartBars, floatingCards;

// Initialize DOM elements after page loads
const initializeElements = () => {
    navbar = document.getElementById('navbar');
    navMenu = document.getElementById('nav-menu');
    navToggle = document.getElementById('nav-toggle');
    navLinks = document.querySelectorAll('.nav-link');
    statNumbers = document.querySelectorAll('.stat-number');
    chartBars = document.querySelectorAll('.chart-bar');
    floatingCards = document.querySelectorAll('.floating-card');
    
    console.log('DOM elements initialized:', {
        navbar: !!navbar,
        navMenu: !!navMenu,
        navToggle: !!navToggle,
        navLinks: navLinks.length,
        statNumbers: statNumbers.length,
        chartBars: chartBars.length,
        floatingCards: floatingCards.length
    });
    
    // Initialize all functionality after elements are loaded
    initializeNavigation();
    initializeAnimations();
    initializeInteractions();
};

// Initialize Navigation functionality
const initializeNavigation = () => {
    if (!navToggle || !navMenu || !navLinks) return;
    
    // Navigation Toggle for Mobile
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger menu
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });
    
    console.log('Navigation initialized successfully');
};

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        console.log('🎯 Navigation clicked:', targetId); // Debug log
        
        const targetSection = document.querySelector(targetId);
        console.log('📍 Target section found:', targetSection); // Debug log
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            console.log('📏 Scrolling to position:', offsetTop); // Debug log
            
            // Use scrollIntoView as a fallback if scrollTo doesn't work
            try {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                console.log('✅ Smooth scroll successful');
            } catch (error) {
                console.log('⚠️ Using fallback scroll method');
                // Fallback for older browsers
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        } else {
            console.error('❌ Target section not found:', targetId);
        }
    });
});

// Animate stat numbers on scroll
const animateNumbers = () => {
    statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateNumber = () => {
            current += increment;
            if (current < target) {
                if (Number.isInteger(target)) {
                    stat.textContent = Math.floor(current);
                } else {
                    stat.textContent = current.toFixed(1);
                }
                requestAnimationFrame(updateNumber);
            } else {
                if (Number.isInteger(target)) {
                    stat.textContent = target;
                } else {
                    stat.textContent = target.toFixed(1);
                }
            }
        };
        
        updateNumber();
    });
};

// Intersection Observer for stat cards
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe about section
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    statObserver.observe(aboutSection);
}

// Chart bar animations
const animateChartBars = () => {
    chartBars.forEach((bar, index) => {
        const height = bar.style.height;
        bar.style.height = '0%';
        
        setTimeout(() => {
            bar.style.transition = 'height 1s ease-out';
            bar.style.height = height;
        }, index * 200);
    });
};

// Intersection Observer for charts
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateChartBars();
            chartObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe charts section
const chartsSection = document.querySelector('.charts-section');
if (chartsSection) {
    chartObserver.observe(chartsSection);
}

// Floating cards hover effect
floatingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.05)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0px) scale(1)';
        card.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (hero && heroVisual) {
        const rate = scrolled * -0.5;
        heroVisual.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effects to stat cards
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0px) scale(1)';
    });
});

// Add hover effects to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0px) scale(1)';
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)';
            }, 3000);
        }
    });
}

// Add typing effect to hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start typing effect when page loads
    setTimeout(typeWriter, 500);
}

// Add scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    scrollObserver.observe(section);
});

// Add ripple effect to buttons
const addRippleEffect = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
};

// Add ripple effect to all buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', addRippleEffect);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
});

// Add smooth reveal animation for elements
const revealElements = document.querySelectorAll('.stat-card, .chart-container, .activity-item, .analytics-card, .project-card');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('revealed');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);

// Add CSS for reveal animation
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    .stat-card, .chart-container, .activity-item, .analytics-card, .project-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(revealStyle);

// Initialize reveal on page load
window.addEventListener('load', revealOnScroll);

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', initializeElements);

// Also initialize on window load as backup
window.addEventListener('load', () => {
    if (!navbar) {
        console.log('DOM not ready, initializing elements...');
        initializeElements();
    }
});

// Test navigation function
window.testNavigation = () => {
    console.log('🧪 Testing navigation...');
    console.log('Current elements:', {
        navbar: !!navbar,
        navLinks: navLinks ? navLinks.length : 'undefined'
    });
    
    if (navLinks && navLinks.length > 0) {
        console.log('🔗 First nav link:', navLinks[0].href);
        console.log('🎯 First nav link text:', navLinks[0].textContent);
    }
    
    // Test scrolling to about section
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        console.log('👤 About section found, scrolling to it...');
        aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        console.log('❌ About section not found');
    }
}; 