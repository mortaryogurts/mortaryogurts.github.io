/* ===================================
   NAVIGATION.JS - Navigation Handling
   Hamburger Menu, Smooth Scroll, Active Links
   =================================== */

class Navigation {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.header = document.getElementById('header');

        this.init();
    }

    init() {
        // Hamburger menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => this.toggleMenu());
        }

        // Close menu when link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Don't close menu for dark mode toggle
                if (!link.classList.contains('dark-mode-toggle')) {
                    this.closeMenu();
                }
            });
        });

        // Update active link on scroll
        window.addEventListener('scroll', () => this.updateActiveLink());
        
        // Close menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        if (this.navMenu) {
            this.navMenu.classList.toggle('active');
            this.hamburger.classList.toggle('active');
        }
    }

    closeMenu() {
        if (this.navMenu) {
            this.navMenu.classList.remove('active');
            this.hamburger.classList.remove('active');
        }
    }

    updateActiveLink() {
        let current = '';

        // Get all sections
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // Check if section is in viewport
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        // Remove active class from all links
        this.navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to current section link
        if (current) {
            const activeLink = document.querySelector(`.nav-link[href="#${current}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
});
