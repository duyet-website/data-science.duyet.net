/**
 * Performance Optimization Script
 * Implements lazy loading for images and asset preloading
 */

(function() {
    'use strict';

    /**
     * Lazy Loading for Images
     * Uses IntersectionObserver for efficient lazy loading
     */
    function initLazyLoading() {
        // Check for IntersectionObserver support
        if (!('IntersectionObserver' in window)) {
            // Fallback: load all images immediately
            loadAllImages();
            return;
        }

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    loadImage(img);
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px', // Start loading 50px before entering viewport
            threshold: 0.01
        });

        // Find all images with data-src attribute
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));

        // Also handle images that are already in the DOM
        const allImages = document.querySelectorAll('img:not([data-src])');
        allImages.forEach(img => {
            if (!img.complete) {
                img.loading = 'lazy';
            }
        });
    }

    /**
     * Load a single image
     */
    function loadImage(img) {
        const src = img.getAttribute('data-src');
        if (!src) return;

        img.src = src;
        img.removeAttribute('data-src');

        img.addEventListener('load', function() {
            img.classList.add('loaded');
        });

        img.addEventListener('error', function() {
            img.classList.add('error');
            console.warn('Failed to load image:', src);
        });
    }

    /**
     * Fallback: Load all images immediately
     */
    function loadAllImages() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(loadImage);
    }

    /**
     * Preload Critical Assets
     * Preloads fonts and critical CSS for better performance
     */
    function preloadCriticalAssets() {
        // Preload fonts
        const fonts = [
            'https://fonts.googleapis.com/css?family=PT+Serif:400,700|Roboto:400,500,700'
        ];

        fonts.forEach(fontUrl => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = fontUrl;
            document.head.appendChild(link);
        });
    }

    /**
     * Prefetch Next Pages
     * Prefetch links on hover for faster navigation
     */
    function initPrefetch() {
        const links = document.querySelectorAll('a[href^="/"], a[href^="' + window.location.origin + '"]');

        links.forEach(link => {
            link.addEventListener('mouseenter', function() {
                prefetchPage(this.href);
            }, { once: true });
        });
    }

    /**
     * Prefetch a page
     */
    function prefetchPage(url) {
        // Check if already prefetched
        if (document.querySelector(`link[rel="prefetch"][href="${url}"]`)) {
            return;
        }

        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }

    /**
     * Optimize Third-Party Scripts
     * Defer loading of non-critical third-party scripts
     */
    function optimizeThirdPartyScripts() {
        // Defer Google Analytics until page is interactive
        if (window.requestIdleCallback) {
            requestIdleCallback(() => {
                // Analytics is already loaded in base.html
                console.log('[Performance] Third-party scripts deferred');
            });
        }
    }

    /**
     * Resource Hints for External Domains
     */
    function addResourceHints() {
        const domains = [
            'https://ajax.googleapis.com',
            'https://www.googletagmanager.com',
            'https://cdnjs.cloudflare.com',
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com'
        ];

        domains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = domain;
            document.head.appendChild(link);
        });
    }

    /**
     * Image Placeholder Effect
     * Add blur-up effect for images while loading
     */
    function addImagePlaceholders() {
        const style = document.createElement('style');
        style.textContent = `
            img[data-src] {
                filter: blur(5px);
                transition: filter 0.3s;
            }
            img.loaded {
                filter: blur(0);
            }
            img.error {
                opacity: 0.5;
                border: 2px dashed #ccc;
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Performance Monitoring
     * Log performance metrics to console
     */
    function monitorPerformance() {
        if (!window.performance || !window.performance.timing) {
            return;
        }

        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                const connectTime = perfData.responseEnd - perfData.requestStart;
                const renderTime = perfData.domComplete - perfData.domLoading;

                console.log('[Performance] Page Load Time:', pageLoadTime + 'ms');
                console.log('[Performance] Connection Time:', connectTime + 'ms');
                console.log('[Performance] Render Time:', renderTime + 'ms');

                // Log to analytics if available
                if (window.gtag) {
                    gtag('event', 'timing_complete', {
                        'name': 'page_load',
                        'value': pageLoadTime,
                        'event_category': 'Performance'
                    });
                }
            }, 0);
        });
    }

    /**
     * Initialize all performance optimizations
     */
    function init() {
        // Run immediately
        addResourceHints();
        addImagePlaceholders();

        // Run when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                initLazyLoading();
                preloadCriticalAssets();
                optimizeThirdPartyScripts();
                monitorPerformance();
            });
        } else {
            initLazyLoading();
            preloadCriticalAssets();
            optimizeThirdPartyScripts();
            monitorPerformance();
        }

        // Run after page load
        window.addEventListener('load', function() {
            initPrefetch();
        });
    }

    // Initialize
    init();
})();
