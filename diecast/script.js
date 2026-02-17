// APEX DIECAST - Main JavaScript

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Render product sections
    renderCarousel();
    renderProductGrid();
    renderBrandFilters();
    
    // Initialize event listeners
    initializeUserDropdown();
    initializeCarousel();
    initializeFilters();
    initializeMobileFilters();
    initializeSearch();
}

// ===== User Dropdown =====
function initializeUserDropdown() {
    const btn = document.getElementById('userMenuBtn');
    const dropdown = document.getElementById('userDropdown');
    
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            closeDropdown();
        } else {
            openDropdown();
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
            closeDropdown();
        }
    });
    
    function openDropdown() {
        dropdown.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
    }
    
    function closeDropdown() {
        dropdown.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
    }
}

// ===== Carousel =====
function renderCarousel() {
    const carousel = document.getElementById('carousel');
    
    featuredProducts.forEach(product => {
        const card = createProductCard(product, true);
        carousel.appendChild(card);
    });
}

function initializeCarousel() {
    const carousel = document.getElementById('carousel');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    
    let scrollPosition = 0;
    const scrollAmount = 320; // Card width + gap
    
    prevBtn.addEventListener('click', () => {
        scrollPosition = Math.max(0, scrollPosition - scrollAmount);
        carousel.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    });
    
    nextBtn.addEventListener('click', () => {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        scrollPosition = Math.min(maxScroll, scrollPosition + scrollAmount);
        carousel.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    });
    
    // Update scroll position on manual scroll
    carousel.addEventListener('scroll', () => {
        scrollPosition = carousel.scrollLeft;
    });
    
    // Keyboard navigation
    prevBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            prevBtn.click();
        }
    });
    
    nextBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            nextBtn.click();
        }
    });
}

// ===== Product Grid =====
function renderProductGrid() {
    const grid = document.getElementById('productGrid');
    
    newestProducts.forEach(product => {
        const card = createProductCard(product, false);
        grid.appendChild(card);
    });
}

// ===== Create Product Card =====
function createProductCard(product, isFeatured = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);
    card.setAttribute('data-brand', product.brand);
    card.setAttribute('data-year', product.year);
    card.setAttribute('data-price', product.price);
    card.setAttribute('data-stock', product.stock);
    
    // Determine badge
    let badgeHTML = '';
    if (isFeatured) {
        badgeHTML = '<span class="product-badge badge-hot">🔥 Hot</span>';
    } else if (product.stock === 'Limited Stock') {
        badgeHTML = '<span class="product-badge badge-limited">Limited</span>';
    } else if (product.stock === 'In Stock') {
        badgeHTML = '<span class="product-badge badge-stock">In Stock</span>';
    } else {
        badgeHTML = '<span class="product-badge badge-out">Out of Stock</span>';
    }
    
    card.innerHTML = `
        <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            ${badgeHTML}
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-details">
                <span class="product-year">${product.year}</span>
                <span class="product-price">$${product.price.toFixed(2)}</span>
            </div>
        </div>
    `;
    
    return card;
}

// ===== Filters =====
function renderBrandFilters() {
    const container = document.getElementById('brandFilters');
    
    brands.forEach(brand => {
        const btn = document.createElement('button');
        btn.className = 'filter-item';
        btn.textContent = brand;
        btn.setAttribute('data-filter', `brand-${brand.toLowerCase().replace(/\s+/g, '-')}`);
        container.appendChild(btn);
    });
}

function initializeFilters() {
    const filterItems = document.querySelectorAll('.filter-item');
    
    filterItems.forEach(item => {
        item.addEventListener('click', () => {
            // Toggle active state
            const isActive = item.classList.contains('active');
            
            // Remove active from siblings in same section
            const section = item.closest('.filter-section');
            section.querySelectorAll('.filter-item').forEach(i => i.classList.remove('active'));
            
            // Add active to clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
            
            // Visual feedback only for mock - would implement actual filtering in production
            console.log('Filter applied:', item.getAttribute('data-filter'));
        });
    });
}

// ===== Mobile Filters =====
function initializeMobileFilters() {
    const sidebar = document.getElementById('sidebar');
    const openBtn = document.getElementById('mobileFilterBtn');
    const closeBtn = document.getElementById('mobileFilterClose');
    
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Close sidebar when clicking outside on mobile
    sidebar.addEventListener('click', (e) => {
        if (e.target === sidebar) {
            sidebar.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== Search =====
function initializeSearch() {
    const form = document.getElementById('searchForm');
    const input = document.getElementById('searchInput');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = input.value.trim();
        
        if (query) {
            // Mock behavior - in production, would route to search results page
            console.log('Searching for:', query);
            alert(`Search functionality coming soon!\nSearching for: "${query}"`);
            
            // Could implement:
            // window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        }
    });
}

// ===== Utility Functions =====

// Smooth scroll to top when clicking logo
document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo-link');
    logo.addEventListener('click', (e) => {
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});
