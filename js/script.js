// Pakistan Independence Day Website JavaScript

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initializeCountdown();
    initializeAnthemControls();
    initializeThemeToggle();
    initializeScrollEffects();
    initializeAnimations();
    updateYearsOfFreedom();
    
    console.log('Pakistan Independence Day Website Loaded Successfully!');
});

// Years of Freedom Calculator
function updateYearsOfFreedom() {
    const independenceYear = 1947;
    const currentYear = new Date().getFullYear();
    const yearsOfFreedom = currentYear - independenceYear;
    
    const yearsElement = document.getElementById('yearsOfFreedom');
    if (yearsElement) {
        yearsElement.textContent = yearsOfFreedom;
    }
}

// Countdown Timer to Next Independence Day
function initializeCountdown() {
    const countdownElement = document.getElementById('countdownTimer');
    if (!countdownElement) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const currentYear = new Date().getFullYear();
        let targetDate = new Date(currentYear, 7, 14); // August 14th (month is 0-indexed)
        
        // If this year's Independence Day has passed, target next year
        if (now > targetDate.getTime()) {
            targetDate = new Date(currentYear + 1, 7, 14);
        }
        
        const distance = targetDate.getTime() - now;
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display
        document.getElementById('days').textContent = days.toString().padStart(3, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // Update countdown title
        const countdownTitle = countdownElement.querySelector('h4');
        if (countdownTitle) {
            countdownTitle.textContent = `Countdown to 14 August ${targetDate.getFullYear()}`;
        }
        
        // If countdown is finished, show celebration message
        if (distance < 0) {
            countdownElement.innerHTML = `
                <h4 class="text-warning mb-3">🎉 Happy Independence Day! 🎉</h4>
                <p class="text-white">Pakistan Zindabad!</p>
            `;
            triggerFireworks();
        }
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// National Anthem Controls
function initializeAnthemControls() {
    const anthem = document.getElementById('nationalAnthem');
    const playBtn = document.getElementById('playAnthemBtn');
    const pauseBtn = document.getElementById('pauseAnthemBtn');
    
    if (!anthem || !playBtn || !pauseBtn) return;
    
    // Play button event
    playBtn.addEventListener('click', function() {
        anthem.play().then(() => {
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-block';
            playBtn.innerHTML = '<div class="loading"></div> Playing...';
        }).catch(error => {
            console.error('Error playing anthem:', error);
            showNotification('Unable to play anthem. Please check your audio settings.', 'warning');
        });
    });
    
    // Pause button event
    pauseBtn.addEventListener('click', function() {
        anthem.pause();
        playBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
        playBtn.innerHTML = '<i class="fas fa-play me-2"></i>Play National Anthem';
    });
    
    // Anthem ended event
    anthem.addEventListener('ended', function() {
        playBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
        playBtn.innerHTML = '<i class="fas fa-play me-2"></i>Play National Anthem';
        showNotification('National Anthem completed. Pakistan Zindabad!', 'success');
    });
    
    // Anthem error event
    anthem.addEventListener('error', function() {
        showNotification('Error loading national anthem audio.', 'error');
    });
}

// Theme Toggle (Day/Night Mode)
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    if (!themeToggle || !themeIcon) return;
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update icon based on current theme
    updateThemeIcon(currentTheme);
    
    // Theme toggle event
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Add golden glow effect in dark mode
        if (newTheme === 'dark') {
            addGoldenGlow();
        } else {
            removeGoldenGlow();
        }
        
        showNotification(`Switched to ${newTheme} mode`, 'info');
    });
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function addGoldenGlow() {
    document.body.style.boxShadow = 'inset 0 0 100px rgba(255, 215, 0, 0.1)';
}

function removeGoldenGlow() {
    document.body.style.boxShadow = 'none';
}

// Scroll Effects
function initializeScrollEffects() {
    const navbar = document.getElementById('mainNavbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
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
}

// Animation on Scroll
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Fireworks Animation
function triggerFireworks() {
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 300);
    }
}

function createFirework() {
    const firework = document.createElement('div');
    firework.className = 'firework';
    
    // Random position
    firework.style.left = Math.random() * window.innerWidth + 'px';
    firework.style.top = Math.random() * window.innerHeight + 'px';
    
    document.body.appendChild(firework);
    
    // Remove firework after animation
    setTimeout(() => {
        firework.remove();
    }, 1000);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${getBootstrapAlertClass(type)} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function getBootstrapAlertClass(type) {
    const alertClasses = {
        'success': 'success',
        'error': 'danger',
        'warning': 'warning',
        'info': 'info'
    };
    return alertClasses[type] || 'info';
}

// Utility Functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getRandomColor() {
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Page-specific initialization
function initializePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            // Home page specific initialization
            break;
        case 'history.html':
            initializeTimeline();
            break;
        case 'leaders.html':
            initializeLeaderProfiles();
            break;
        case 'symbols.html':
            initializeSymbolsPage();
            break;
        case 'gallery.html':
            initializeGallery();
            break;
        case 'wishes.html':
            initializeWishesWall();
            break;
        case 'quiz.html':
            initializeQuiz();
            break;
        case 'contact.html':
            initializeContactForm();
            break;
    }
}

// Placeholder functions for page-specific features
function initializeTimeline() {
    console.log('Timeline initialized');
}

function initializeLeaderProfiles() {
    console.log('Leader profiles initialized');
}

function initializeSymbolsPage() {
    console.log('Symbols page initialized');
}

function initializeGallery() {
    console.log('Gallery initialized');
}

function initializeWishesWall() {
    console.log('Wishes wall initialized');
}

function initializeQuiz() {
    console.log('Quiz initialized');
}

function initializeContactForm() {
    console.log('Contact form initialized');
}

// Initialize page-specific features
document.addEventListener('DOMContentLoaded', initializePage);

// Export functions for use in other scripts
window.PakistanWebsite = {
    showNotification,
    triggerFireworks,
    formatNumber,
    getRandomColor
};

