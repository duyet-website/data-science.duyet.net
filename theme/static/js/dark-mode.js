/**
 * Dark Mode Toggle Script
 * Handles theme switching with localStorage persistence
 */

(function() {
    'use strict';

    const STORAGE_KEY = 'theme-preference';

    // Get theme preference from localStorage or system preference
    function getThemePreference() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return stored;
        }

        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }

        return 'light';
    }

    // Apply theme to document
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        // Update toggle button icon
        updateToggleIcon(theme);
    }

    // Update toggle button icon
    function updateToggleIcon(theme) {
        const toggleBtn = document.getElementById('dark-mode-toggle');
        if (!toggleBtn) return;

        if (theme === 'dark') {
            toggleBtn.innerHTML = '☀️';
            toggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            toggleBtn.innerHTML = '🌙';
            toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // Toggle theme
    function toggleTheme() {
        const currentTheme = getThemePreference();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        localStorage.setItem(STORAGE_KEY, newTheme);
        applyTheme(newTheme);

        // Dispatch custom event for other scripts
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
    }

    // Initialize theme on page load (before DOM ready for no flash)
    const initialTheme = getThemePreference();
    applyTheme(initialTheme);

    // Set up toggle button when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        // Create and insert toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'dark-mode-toggle';
        toggleBtn.className = 'dark-mode-toggle';
        toggleBtn.setAttribute('aria-label', initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        toggleBtn.setAttribute('title', 'Toggle dark mode');

        updateToggleIcon(initialTheme);

        toggleBtn.addEventListener('click', toggleTheme);

        document.body.appendChild(toggleBtn);

        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
                const newTheme = e.matches ? 'dark' : 'light';
                localStorage.setItem(STORAGE_KEY, newTheme);
                applyTheme(newTheme);
            });
        }
    });

    // Expose API for programmatic control
    window.darkMode = {
        toggle: toggleTheme,
        get: getThemePreference,
        set: function(theme) {
            if (theme !== 'light' && theme !== 'dark') {
                console.error('Invalid theme. Use "light" or "dark".');
                return;
            }
            localStorage.setItem(STORAGE_KEY, theme);
            applyTheme(theme);
        }
    };
})();
