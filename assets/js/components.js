/**
 * Components Loader - Loads reusable header, menu, and footer components
 * Eliminates code duplication across pages
 */

class ComponentsLoader {
    constructor() {
        this.pathPrefix = this.detectPathPrefix();
    }

    /**
     * Detect the correct path prefix based on current location
     */
    detectPathPrefix() {
        const path = window.location.pathname;
        if (path.includes('/Pages/') || path.includes('/Posts/')) {
            return '../';
        }
        return '';
    }

    /**
     * Load a component from file
     */
    async loadComponent(componentName) {
        try {
            const response = await fetch(`${this.pathPrefix}components/${componentName}.html`);
            if (!response.ok) {
                throw new Error(`Failed to load ${componentName}`);
            }
            return await response.text();
        } catch (error) {
            console.error(`Error loading component ${componentName}:`, error);
            return null;
        }
    }

    /**
     * Load and insert header component
     */
    async loadHeader() {
        const headerHTML = await this.loadComponent('header');
        if (headerHTML) {
            const headerElement = document.getElementById('header');
            if (headerElement) {
                headerElement.outerHTML = headerHTML;
            }
        }
    }

    /**
     * Load and insert menu component
     */
    async loadMenu() {
        const menuHTML = await this.loadComponent('menu');
        if (menuHTML) {
            const menuElement = document.getElementById('menu');
            if (menuElement) {
                menuElement.outerHTML = menuHTML;
            }
        }
    }

    /**
     * Load and insert footer component
     */
    async loadFooter() {
        const footerHTML = await this.loadComponent('footer');
        if (footerHTML) {
            const footerElement = document.getElementById('footer');
            if (footerElement) {
                footerElement.outerHTML = footerHTML;
            }
        }
    }

    /**
     * Load all components
     */
    async loadAll() {
        await Promise.all([
            this.loadHeader(),
            this.loadMenu(),
            this.loadFooter()
        ]);
    }

    /**
     * Update all links in components to use correct prefix
     */
    updateLinks() {
        const links = document.querySelectorAll('a[href], img[src], link[href]');
        links.forEach(element => {
            const attr = element.tagName === 'IMG' ? 'src' : 'href';
            const value = element.getAttribute(attr);
            
            // Skip external links, anchors, and already prefixed links
            if (!value || value.startsWith('http') || value.startsWith('#') || 
                value.startsWith('mailto:') || value.includes('../')) {
                return;
            }

            // Add prefix if we're in a subdirectory
            if (this.pathPrefix && !value.startsWith('/')) {
                element.setAttribute(attr, this.pathPrefix + value);
            }
        });
    }
}

// Initialize components loader when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    const componentsLoader = new ComponentsLoader();
    await componentsLoader.loadAll();
    componentsLoader.updateLinks();
});

// Make ComponentsLoader available globally
window.ComponentsLoader = ComponentsLoader;
