/**
 * Posts Loader - Dynamically loads project/blog entries from posts-config.json
 * Makes it easy to add new entries by just updating the JSON file
 */

class PostsLoader {
    constructor() {
        this.postsData = null;
        this.currentPage = this.detectCurrentPage();
    }

    /**
     * Detect which page we're on based on the URL
     */
    detectCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('page_01.html')) return 1;
        if (path.includes('page_02.html')) return 2;
        return 0; // index.html
    }

    /**
     * Get the correct path prefix based on current page location
     */
    getPathPrefix() {
        const path = window.location.pathname;
        if (path.includes('/Pages/') || path.includes('/Posts/')) {
            return '../';
        }
        return '';
    }

    /**
     * Load blogs configuration from JSON file
     */
    async loadPostsConfig() {
        try {
            const prefix = this.getPathPrefix();
            const response = await fetch(`${prefix}posts-config.json`);
            this.postsData = await response.json();
            return this.postsData;
        } catch (error) {
            console.error('Error loading blogs configuration:', error);
            return null;
        }
    }

    /**
     * Generate HTML for a single blog post
     */
    generatePostHTML(post) {
        const prefix = this.getPathPrefix();
        const updateDateHTML = post.updateDate 
            ? `<time class="published" datetime="${post.updateDate}">Updated: ${post.updateDate}</time>` 
            : '';

        return `
            <li>
                <article>
                    <header>
                        <h3><a href="${prefix}${post.url}">${post.title}</a></h3>
                        <time class="published" datetime="${post.date}">${post.dateDisplay}</time>
                        ${updateDateHTML}
                    </header>
                    <a href="${prefix}${post.url}" class="image">
                        <img src="${prefix}${post.image}" alt="${post.title}" />
                    </a>
                </article>
            </li>
        `;
    }

    /**
     * Generate pagination HTML with elegant dot design
     */
    generatePaginationHTML() {
        const prefix = this.getPathPrefix();
        const pages = this.postsData.pages;
        const chapterLabels = ['CHAPTER I', 'CHAPTER II', 'CHAPTER III'];
        
        let paginationHTML = '<div class="container">';
        pages.forEach((page, index) => {
            const isActive = page.pageNumber === this.currentPage ? 'active' : '';
            const pageLabel = chapterLabels[index] || page.title;
            paginationHTML += `
                <span class="circle ${isActive}" data-page-label="${pageLabel}">
                    <span>
                        <h3><a href="${prefix}${page.url}" aria-label="Go to ${pageLabel}">${page.pageNumber}</a></h3>
                    </span>
                </span>
            `;
        });
        paginationHTML += '</div>';
        
        return paginationHTML;
    }

    /**
     * Render blogs for the current page
     */
    async renderPosts() {
        await this.loadPostsConfig();
        
        if (!this.postsData) {
            console.error('No posts data available');
            return;
        }

        // Filter blogs for current page
        const pagePosts = this.postsData.blogs.filter(post => post.page === this.currentPage);
        
        // Find the blog list container
        const postContainer = document.querySelector('.posts');
        if (!postContainer) {
            console.error('Post container not found');
            return;
        }

        // Generate HTML for all posts
        let postsHTML = '';
        pagePosts.forEach(post => {
            postsHTML += this.generatePostHTML(post);
        });

        // Add pagination
        postsHTML += `
            <li>
                <header>
                    ${this.generatePaginationHTML()}
                </header>
            </li>
        `;

        // Insert into DOM
        postContainer.innerHTML = postsHTML;
    }

    /**
     * Get all posts sorted by date (most recent first)
     */
    getAllPostsSorted() {
        if (!this.postsData) return [];
        return [...this.postsData.blogs].sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    /**
     * Get featured posts
     */
    getFeaturedPosts() {
        if (!this.postsData) return [];
        return this.postsData.blogs.filter(post => post.featured);
    }

    /**
     * Get posts by category
     */
    getPostsByCategory(category) {
        if (!this.postsData) return [];
        return this.postsData.blogs.filter(post => post.category === category);
    }
}

// Initialize and render blogs when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    const postsLoader = new PostsLoader();
    await postsLoader.renderPosts();
});

// Make PostsLoader available globally if needed
window.PostsLoader = PostsLoader;
