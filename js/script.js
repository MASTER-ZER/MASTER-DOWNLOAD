// Mobile-optimized JavaScript

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Animate on scroll - optimized for mobile
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100; // Reduced for mobile
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animated');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Download app function
function downloadApp(appType) {
    // Create a temporary link element
    const link = document.createElement('a');
    
    // Set the download URL based on app type
    if (appType === 'qr') {
        link.href = 'apps/master-qr.apk';
        link.download = 'MASTER-QR.apk';
    } else if (appType === 'converter') {
        link.href = 'apps/master-converter.apk';
        link.download = 'MASTER-CONVERTER.apk';
    }
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show download notification
    showNotification('بدأ التحميل... تحقق من مجلد التحميلات');
}

// Mobile-optimized notification function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, #ffd700, #ffed4e);
        color: #0a0a0a;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
        font-size: 1rem;
        text-align: center;
        max-width: 90%;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(10px)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-20px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Touch-friendly button interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add touch feedback to buttons
    const buttons = document.querySelectorAll('.download-btn, .card-btn, .nav-menu a');
    
    buttons.forEach(button => {
        // Touch start
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        // Touch end
        button.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        }, { passive: true });
        
        // Touch cancel
        button.addEventListener('touchcancel', function() {
            this.style.transform = '';
        }, { passive: true });
    });
});

// Prevent zoom on double tap for iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Optimized parallax effect for mobile
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) { // Only on larger screens
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Mobile menu improvements
function handleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const menuItems = navMenu.querySelectorAll('a');
    
    // Close menu when clicking on a menu item
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            // Add small delay for smooth transition
            setTimeout(() => {
                // Menu will close automatically due to smooth scroll
            }, 100);
        });
    });
}

// Initialize mobile menu
document.addEventListener('DOMContentLoaded', handleMobileMenu);

// Optimize scroll performance
let ticking = false;

function updateScrollEffects() {
    animateOnScroll();
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

// Add loading states for better UX
document.querySelectorAll('.download-btn, .card-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            const originalText = this.textContent;
            
            // Show loading state
            this.style.opacity = '0.7';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.classList.remove('loading');
                this.style.opacity = '';
                this.style.pointerEvents = '';
            }, 2000);
        }
    });
});

// Add sparkle animation to CSS dynamically
const sparkleCSS = `
@keyframes sparkle {
    0% {
        transform: scale(0) rotate(0deg);
        opacity: 1;
    }
    50% {
        transform: scale(1) rotate(180deg);
        opacity: 1;
    }
    100% {
        transform: scale(0) rotate(360deg);
        opacity: 0;
    }
}
`;

const style = document.createElement('style');
style.textContent = sparkleCSS;
document.head.appendChild(style);
