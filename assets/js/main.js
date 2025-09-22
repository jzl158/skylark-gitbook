// Skylark Gitbook Navigation and Functionality

class SkylarkGitbook {
    constructor() {
        this.currentSection = 'welcome';
        this.sections = {};
        this.init();
    }

    init() {
        this.loadAllSections();
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupScrollSpy();
        this.setupSearchFunctionality();
    }

    async loadAllSections() {
        // Load external section files
        const sectionFiles = [
            { id: 'how-skylark-works', file: 'pages/how-skylark-works.html' },
            { id: 'platform-economics', file: 'pages/platform-economics.html' },
            { id: 'referral-program', file: 'pages/remaining-sections.html', selector: '#referral-program' },
            { id: 'why-choose-skylark', file: 'pages/remaining-sections.html', selector: '#why-choose-skylark' },
            { id: 'overview', file: 'pages/remaining-sections.html', selector: '#overview' },
            { id: 'why-start-community', file: 'pages/remaining-sections.html', selector: '#why-start-community' },
            { id: 'step-by-step', file: 'pages/remaining-sections.html', selector: '#step-by-step' },
            { id: 'detailed-how-it-works', file: 'pages/remaining-sections.html', selector: '#detailed-how-it-works' },
            { id: 'tokenomics', file: 'pages/tokenomics-ecosystem.html', selector: '#tokenomics' },
            { id: 'refer-and-earn', file: 'pages/tokenomics-ecosystem.html', selector: '#refer-and-earn' },
            { id: 'partnership-ecosystem', file: 'pages/tokenomics-ecosystem.html', selector: '#partnership-ecosystem' },
            { id: 'skylark-ecosystem', file: 'pages/tokenomics-ecosystem.html', selector: '#skylark-ecosystem' },
            { id: 'other-products', file: 'pages/tokenomics-ecosystem.html', selector: '#other-products' }
        ];

        const contentPlaceholder = document.getElementById('content-placeholder');
        
        for (const section of sectionFiles) {
            try {
                const response = await fetch(section.file);
                const html = await response.text();
                
                if (section.selector) {
                    // Extract specific section from the file
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = html;
                    const sectionElement = tempDiv.querySelector(section.selector);
                    if (sectionElement) {
                        contentPlaceholder.appendChild(sectionElement);
                    }
                } else {
                    // Add entire file content
                    contentPlaceholder.innerHTML += html;
                }
            } catch (error) {
                console.error(`Error loading section ${section.id}:`, error);
            }
        }
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link, .nav-sublink');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const sectionId = href.substring(1);
                    this.showSection(sectionId);
                    this.updateActiveNav(link);
                }
            });
        });

        // Handle CTA button navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cta-button')) {
                const href = e.target.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const sectionId = href.substring(1);
                    this.showSection(sectionId);
                    this.updateActiveNavById(sectionId);
                }
            }
        });
    }

    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Scroll to top of content
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.scrollTop = 0;
            }
            
            // Update page title
            this.updatePageTitle(sectionId);
            
            // Update URL hash
            window.history.pushState({}, '', `#${sectionId}`);
        }
    }

    updateActiveNav(clickedLink) {
        // Remove active class from all nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to clicked link
        if (clickedLink.classList.contains('nav-link')) {
            clickedLink.classList.add('active');
        } else {
            // If it's a sublink, find parent nav-link
            const parentSection = clickedLink.closest('.nav-section');
            if (parentSection) {
                const parentLink = parentSection.querySelector('.nav-link');
                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    }

    updateActiveNavById(sectionId) {
        const targetLink = document.querySelector(`a[href="#${sectionId}"]`);
        if (targetLink) {
            this.updateActiveNav(targetLink);
        }
    }

    updatePageTitle(sectionId) {
        const titles = {
            'welcome': 'Welcome - Skylark Documentation',
            'getting-started': 'Getting Started - Skylark Documentation',
            'how-skylark-works': 'How Skylark Works - Skylark Documentation',
            'platform-economics': 'Platform Economics - Skylark Documentation',
            'referral-program': 'Referral Program - Skylark Documentation',
            'why-choose-skylark': 'Why Choose Skylark - Skylark Documentation',
            'overview': 'Overview - Skylark Documentation',
            'why-start-community': 'Why Start a Community - Skylark Documentation',
            'step-by-step': 'Step by Step - Skylark Documentation',
            'detailed-how-it-works': 'Detailed How it Works - Skylark Documentation',
            'tokenomics': 'Tokenomics - Skylark Documentation',
            'refer-and-earn': 'Refer and Earn - Skylark Documentation',
            'partnership-ecosystem': 'Partnership Ecosystem - Skylark Documentation',
            'skylark-ecosystem': 'Skylark Ecosystem - Skylark Documentation',
            'other-products': 'Other Products - Skylark Documentation'
        };
        
        document.title = titles[sectionId] || 'Skylark Documentation';
    }

    setupMobileMenu() {
        // Create mobile menu toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.style.cssText = `
            display: none;
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1000;
            background: #4c51bf;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 6px;
            font-size: 18px;
            cursor: pointer;
        `;

        document.body.appendChild(mobileToggle);

        // Toggle sidebar on mobile
        mobileToggle.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.querySelector('.sidebar');
            const isClickInsideSidebar = sidebar.contains(e.target);
            const isClickOnToggle = mobileToggle.contains(e.target);
            
            if (!isClickInsideSidebar && !isClickOnToggle && window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });

        // Show/hide mobile toggle based on screen size
        const checkScreenSize = () => {
            if (window.innerWidth <= 768) {
                mobileToggle.style.display = 'block';
            } else {
                mobileToggle.style.display = 'none';
                document.querySelector('.sidebar').classList.remove('open');
            }
        };

        window.addEventListener('resize', checkScreenSize);
        checkScreenSize(); // Initial check
    }

    setupScrollSpy() {
        // Scroll spy for long sections
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.addEventListener('scroll', () => {
                // Add any scroll-based functionality here
                // For example, showing/hiding a "back to top" button
                this.handleScrollEffects();
            });
        }
    }

    handleScrollEffects() {
        const mainContent = document.querySelector('.main-content');
        const scrollTop = mainContent.scrollTop;
        
        // Show/hide back to top button
        let backToTopBtn = document.querySelector('.back-to-top');
        if (!backToTopBtn) {
            backToTopBtn = document.createElement('button');
            backToTopBtn.className = 'back-to-top';
            backToTopBtn.innerHTML = '↑';
            backToTopBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: #4c51bf;
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 20px;
                cursor: pointer;
                opacity: 0;
                transition: opacity 0.3s ease;
                z-index: 1000;
            `;
            
            backToTopBtn.addEventListener('click', () => {
                mainContent.scrollTo({ top: 0, behavior: 'smooth' });
            });
            
            document.body.appendChild(backToTopBtn);
        }
        
        if (scrollTop > 300) {
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
        }
    }

    setupSearchFunctionality() {
        // Create search box
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" placeholder="Search documentation..." class="search-input">
            <div class="search-results"></div>
        `;
        searchContainer.style.cssText = `
            padding: 20px;
            border-bottom: 1px solid #e1e4e8;
        `;

        const sidebarContent = document.querySelector('.sidebar-content');
        sidebarContent.insertBefore(searchContainer, sidebarContent.firstChild);

        const searchInput = searchContainer.querySelector('.search-input');
        const searchResults = searchContainer.querySelector('.search-results');

        // Style search input
        searchInput.style.cssText = `
            width: 100%;
            padding: 10px;
            border: 1px solid #e1e4e8;
            border-radius: 6px;
            font-size: 14px;
        `;

        // Style search results
        searchResults.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #e1e4e8;
            border-top: none;
            max-height: 200px;
            overflow-y: auto;
            display: none;
            z-index: 1000;
        `;

        // Search functionality
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value, searchResults);
            }, 300);
        });

        // Hide search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchContainer.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    performSearch(query, resultsContainer) {
        if (query.length < 2) {
            resultsContainer.style.display = 'none';
            return;
        }

        const sections = document.querySelectorAll('.content-section');
        const results = [];

        sections.forEach(section => {
            const sectionId = section.id;
            const sectionTitle = section.querySelector('h1')?.textContent || sectionId;
            const sectionContent = section.textContent.toLowerCase();
            
            if (sectionContent.includes(query.toLowerCase())) {
                results.push({
                    id: sectionId,
                    title: sectionTitle,
                    preview: this.getSearchPreview(sectionContent, query)
                });
            }
        });

        this.displaySearchResults(results, resultsContainer, query);
    }

    getSearchPreview(content, query) {
        const index = content.toLowerCase().indexOf(query.toLowerCase());
        if (index === -1) return '';
        
        const start = Math.max(0, index - 50);
        const end = Math.min(content.length, index + 50);
        return content.substring(start, end) + '...';
    }

    displaySearchResults(results, container, query) {
        if (results.length === 0) {
            container.innerHTML = '<div style="padding: 15px; color: #666;">No results found</div>';
        } else {
            container.innerHTML = results.map(result => `
                <div class="search-result-item" data-section="${result.id}" style="
                    padding: 15px;
                    border-bottom: 1px solid #f0f0f0;
                    cursor: pointer;
                    hover: background-color: #f8f9fa;
                ">
                    <div style="font-weight: 500; color: #4c51bf; margin-bottom: 5px;">
                        ${result.title}
                    </div>
                    <div style="font-size: 12px; color: #666;">
                        ${result.preview}
                    </div>
                </div>
            `).join('');

            // Add click handlers to search results
            container.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const sectionId = item.dataset.section;
                    this.showSection(sectionId);
                    this.updateActiveNavById(sectionId);
                    container.style.display = 'none';
                });
            });
        }
        
        container.style.display = 'block';
    }

    // Handle browser back/forward buttons
    handlePopState() {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            this.showSection(hash);
            this.updateActiveNavById(hash);
        }
    }
}

// Initialize the Gitbook when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const gitbook = new SkylarkGitbook();
    
    // Handle browser navigation
    window.addEventListener('popstate', () => {
        gitbook.handlePopState();
    });
    
    // Handle initial hash in URL
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        setTimeout(() => {
            gitbook.showSection(sectionId);
            gitbook.updateActiveNavById(sectionId);
        }, 500); // Wait for sections to load
    }
});

// Add some additional styling for search results hover effect
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .search-result-item:hover {
            background-color: #f8f9fa !important;
        }
        
        .search-container {
            position: relative;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block !important;
            }
        }
    `;
    document.head.appendChild(style);
});