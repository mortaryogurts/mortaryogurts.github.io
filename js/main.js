/* ===================================
   MAIN.JS - Main Functionality
   Contact Form Handling, Smooth Scrolling
   =================================== */

class Portfolio {
    constructor() {
        this.contactForm = document.getElementById('contact-form');
        this.init();
    }

    init() {
        // Initialize contact form handling
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Handle smooth scrolling for anchor links
        this.setupSmoothScroll();

        // Log portfolio loaded
        console.log('🚀 Portfolio loaded successfully!');
    }

    handleFormSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this.contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        // Validate form
        if (!this.validateForm(data)) {
            this.showMessage('Please fill in all fields correctly.', 'error');
            return;
        }

        // Show loading state
        this.showFormLoading(true);

        // Simulate form submission (in production, send to backend)
        setTimeout(() => {
            this.handleFormSuccess(data);
        }, 1500);
    }

    validateForm(data) {
        // Check if all fields are filled
        if (!data.name || !data.email || !data.subject || !data.message) {
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return false;
        }

        return true;
    }

    handleFormSuccess(data) {
        this.showFormLoading(false);
        this.showMessage('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
        this.contactForm.reset();

        // Log the form data (in production, this would be sent to a server)
        console.log('Form submitted:', data);
    }

    showMessage(message, type) {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message--${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 16px;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
            ${type === 'success' 
                ? 'background-color: rgba(52, 199, 89, 0.1); color: #34c759; border: 1px solid #34c759;'
                : 'background-color: rgba(255, 59, 48, 0.1); color: #ff3b30; border: 1px solid #ff3b30;'
            }
        `;

        // Insert before form
        this.contactForm.insertBefore(messageEl, this.contactForm.firstChild);

        // Remove message after 5 seconds
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => messageEl.remove(), 300);
        }, 5000);
    }

    showFormLoading(isLoading) {
        const submitBtn = this.contactForm.querySelector('button[type="submit"]');
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            submitBtn.style.opacity = '0.7';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            submitBtn.style.opacity = '1';
        }
    }

    setupSmoothScroll() {
        // Handle smooth scrolling for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Skip dark mode toggle
                if (link.classList.contains('dark-mode-toggle')) {
                    return;
                }

                // Skip if href is just '#'
                if (href === '#') {
                    return;
                }

                e.preventDefault();

                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }

    .form-message {
        margin-bottom: 16px;
        padding: 12px 16px;
        border-radius: 8px;
        font-weight: 500;
    }

    .form-message--success {
        background-color: rgba(52, 199, 89, 0.1);
        color: #34c759;
        border: 1px solid #34c759;
    }

    .form-message--error {
        background-color: rgba(255, 59, 48, 0.1);
        color: #ff3b30;
        border: 1px solid #ff3b30;
    }
`;
document.head.appendChild(style);

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});
