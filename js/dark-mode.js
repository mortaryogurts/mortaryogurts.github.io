/* ===================================
   DARK-MODE.JS - Dark Mode Toggle
   Switches between light and dark themes
   With localStorage persistence
   =================================== */

class DarkMode {
    constructor() {
        this.toggle = document.getElementById('dark-mode-toggle');
        this.body = document.body;
        this.storageKey = 'portfolio-dark-mode';

        this.init();
    }

    init() {
        // Check for saved preference or system preference
        const savedMode = this.getSavedMode();
        const systemPreference = this.getSystemPreference();
        const isDarkMode = savedMode !== null ? savedMode : systemPreference;

        if (isDarkMode) {
            this.enableDarkMode();
        } else {
            this.disableDarkMode();
        }

        // Add click listener to toggle
        if (this.toggle) {
            this.toggle.addEventListener('click', () => this.toggleDarkMode());
        }

        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                // Only update if user hasn't set a preference
                if (this.getSavedMode() === null) {
                    if (e.matches) {
                        this.enableDarkMode();
                    } else {
                        this.disableDarkMode();
                    }
                }
            });
        }
    }

    toggleDarkMode() {
        if (this.body.classList.contains('dark-mode')) {
            this.disableDarkMode();
        } else {
            this.enableDarkMode();
        }
    }

    enableDarkMode() {
        this.body.classList.add('dark-mode');
        if (this.toggle) {
            this.toggle.textContent = '☀️';
            this.toggle.setAttribute('aria-label', 'Switch to light mode');
        }
        localStorage.setItem(this.storageKey, 'true');
    }

    disableDarkMode() {
        this.body.classList.remove('dark-mode');
        if (this.toggle) {
            this.toggle.textContent = '🌙';
            this.toggle.setAttribute('aria-label', 'Switch to dark mode');
        }
        localStorage.setItem(this.storageKey, 'false');
    }

    getSavedMode() {
        const saved = localStorage.getItem(this.storageKey);
        if (saved === null) return null;
        return saved === 'true';
    }

    getSystemPreference() {
        if (!window.matchMedia) return false;
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
}

// Initialize dark mode when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DarkMode();
});
