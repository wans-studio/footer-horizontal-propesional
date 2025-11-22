// Main JavaScript file for Footer Interactivity

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Professional Footer Loaded!');
    
    // Initialize all functionality
    initMobileToggle();
    initNewsletterForm();
    initScrollToTop();
    initSmoothScroll();
    initAnimations();
});

// Mobile Dropdown Toggle Functionality
function initMobileToggle() {
    const toggleButtons = document.querySelectorAll('.mobile-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Find the next sibling element (the links list)
            const content = this.parentElement.nextElementSibling;
            
            if (content) {
                content.classList.toggle('active');
            }
        });
    });
}

// Newsletter Form Validation and Submission
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('emailInput');
    const formMessage = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            // Validate email
            if (!isValidEmail(email)) {
                showMessage('error', 'Mohon masukkan alamat email yang valid!');
                return;
            }
            
            // Simulate form submission
            submitNewsletter(email);
        });
    }
}

// Email Validation Function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simulate Newsletter Submission
function submitNewsletter(email) {
    const formMessage = document.getElementById('formMessage');
    const emailInput = document.getElementById('emailInput');
    const submitBtn = document.querySelector('.submit-btn');
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    
    // Simulate API call with setTimeout
    setTimeout(() => {
        // Success message
        showMessage('success', 'Terima kasih! Email Anda telah berhasil didaftarkan.');
        
        // Reset form
        emailInput.value = '';
        
        // Reset button
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        submitBtn.disabled = false;
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
        
    }, 1500);
}

// Show Form Message
function showMessage(type, message) {
    const formMessage = document.getElementById('formMessage');
    
    formMessage.className = 'form-message ' + type;
    formMessage.textContent = message;
    formMessage.style.display = 'block';
}

// Scroll to Top Button Functionality
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    if (scrollTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        // Scroll to top when clicked
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Smooth Scroll for Internal Links
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Scroll to Footer Function
window.scrollToFooter = function() {
    const footer = document.querySelector('.footer');
    
    if (footer) {
        footer.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

// Initialize Scroll Animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe footer columns
    const footerColumns = document.querySelectorAll('.footer-column');
    footerColumns.forEach(column => {
        observer.observe(column);
    });
}

// Social Media Click Tracking (Optional)
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        const platform = this.classList[1]; // Gets the platform class name
        console.log(`Social media clicked: ${platform}`);
        
        // Add analytics tracking here if needed
        // Example: gtag('event', 'social_click', { platform: platform });
    });
});

// Add hover effect enhancement for links
document.querySelectorAll('.footer-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Prevent form submission on Enter key in other inputs
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.type !== 'submit') {
            e.preventDefault();
        }
    });
});

// Console welcome message
console.log('%c Professional Footer by TechCorp ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; border-radius: 5px; font-size: 14px; font-weight: bold;');
console.log('%c Built with ❤️ using HTML, CSS & JavaScript ', 'color: #667eea; font-size: 12px;');