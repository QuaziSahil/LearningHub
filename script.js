// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    const courseCards = document.querySelectorAll('.course-card');
    
    [...featureCards, ...courseCards].forEach(card => {
        observer.observe(card);
    });
});

// Course selection function
function showCourse(courseName) {
    if (courseName === 'html') {
        // Redirect to HTML course page
        window.location.href = 'html-course.html';
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.padding = '1rem 0';
    }
});

// Animate progress bars when they come into view
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
        const parentCard = bar.closest('.course-card');
        const rect = parentCard.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            // Get the original width attribute to know the target width
            const computedStyle = getComputedStyle(bar);
            const targetWidth = computedStyle.width;
            
            // Reset width to 0 then animate to original value
            setTimeout(() => {
                bar.style.width = targetWidth;
            }, 100);
        }
    });
};

// Run on scroll and load
window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Initialize floating cards animation
document.addEventListener('DOMContentLoaded', () => {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add random delays for more natural floating
        card.style.animationDelay = `${index * 2}s`;
    });
});