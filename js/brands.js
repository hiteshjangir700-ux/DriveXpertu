// ===== BRANDS PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Brands page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Brands page loaded');
    initBrandFilters();
    initBrandCards();
    initBrandShowcase();
    initFeaturedBrand();
    initBrandFeatures();
});

// ===== 1. BRAND FILTERS =====
function initBrandFilters() {
    const filterTags = document.querySelectorAll('.filter-tag');
    const brandSections = document.querySelectorAll('.brand-section');
    const brandCards = document.querySelectorAll('.brand-card');
    
    if (!filterTags.length) return;
    
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active class from all tags
            filterTags.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tag
            this.classList.add('active');
            
            const filter = this.textContent.trim().toLowerCase();
            console.log('Filtering by:', filter);
            
            if (filter === 'all brands') {
                // Show all sections
                brandSections.forEach(section => {
                    section.style.display = 'block';
                });
                showNotification('Showing all brands', 'info');
            } else {
                // Hide/show based on category
                brandSections.forEach(section => {
                    const sectionTitle = section.querySelector('.section-title')?.textContent.toLowerCase() || '';
                    
                    if (sectionTitle.includes(filter)) {
                        section.style.display = 'block';
                        
                        // Animate cards in this section
                        const cards = section.querySelectorAll('.brand-card');
                        cards.forEach((card, index) => {
                            card.style.animation = 'none';
                            setTimeout(() => {
                                card.style.animation = 'fadeInUp 0.5s ease';
                            }, index * 100);
                        });
                    } else {
                        section.style.display = 'none';
                    }
                });
                
                showNotification(`Showing ${filter} brands`, 'success');
            }
        });
    });
}

// ===== 2. BRAND CARDS INTERACTIONS =====
function initBrandCards() {
    const brandCards = document.querySelectorAll('.brand-card');
    const viewBtns = document.querySelectorAll('.brand-view-btn');
    
    // Brand card click
    brandCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on button
            if (e.target.classList.contains('brand-view-btn')) {
                return;
            }
            
            const brandName = this.querySelector('h3')?.textContent || 'Brand';
            const productCount = this.querySelector('.brand-products')?.textContent || '0 products';
            
            showNotification(`${brandName} - ${productCount}`, 'info');
        });
        
        // Hover effect
        card.addEventListener('mouseenter', function() {
            const logo = this.querySelector('.brand-logo');
            if (logo) {
                logo.style.transition = 'all 0.5s ease';
            }
        });
    });
    
    // View collection buttons
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const brandCard = this.closest('.brand-card');
            const brandName = brandCard.querySelector('h3')?.textContent || 'Brand';
            
            // Button animation
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.style.opacity = '0.7';
            
            showNotification(`Loading ${brandName} products...`, 'info');
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.opacity = '1';
                // Redirect to products page (simulated)
                window.location.href = `products.html?brand=${brandName.toLowerCase()}`;
            }, 1000);
        });
    });
}

// ===== 3. BRAND SHOWCASE INTERACTIONS =====
function initBrandShowcase() {
    const showcaseCards = document.querySelectorAll('.showcase-card');
    
    showcaseCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('h4')?.textContent || 'Product';
            const brandName = this.querySelector('.brand-name')?.textContent || 'Brand';
            const price = this.querySelector('.price')?.textContent || '';
            
            showNotification(`${brandName} - ${productName} ${price}`, 'success');
            
            // Add to cart simulation
            const addToCart = confirm(`Add ${productName} to cart?`);
            if (addToCart) {
                // Create product object
                const product = {
                    id: Date.now(),
                    name: productName,
                    price: price,
                    image: this.querySelector('img')?.src || '',
                    quantity: 1
                };
                
                // Add to cart if function exists
                if (typeof addToCart === 'function') {
                    window.addToCart(product);
                }
                
                // Visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                showNotification(`${productName} added to cart!`, 'success');
            }
        });
    });
}

// ===== 4. FEATURED BRAND BANNER =====
function initFeaturedBrand() {
    const featuredBanner = document.querySelector('.featured-brand-banner');
    const shopBtn = document.querySelector('.featured-brand-content .btn-primary');
    
    if (featuredBanner) {
        // Banner click
        featuredBanner.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }
            
            const brandName = this.querySelector('h2')?.textContent || 'Brand';
            showNotification(`Explore ${brandName} collection`, 'info');
        });
    }
    
    if (shopBtn) {
        shopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const brandName = this.closest('.featured-brand-content').querySelector('h2')?.textContent || 'Brand';
            
            // Button animation
            const originalText = this.innerHTML;
            this.innerHTML = 'Loading... <i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                showNotification(`Redirecting to ${brandName} store...`, 'success');
                // Simulate redirect
                window.location.href = `products.html?brand=${brandName.toLowerCase()}&featured=true`;
            }, 1000);
        });
    }
}

// ===== 5. BRAND FEATURES INTERACTIONS =====
function initBrandFeatures() {
    const featureCards = document.querySelectorAll('.brand-feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const feature = this.querySelector('h3')?.textContent || 'Feature';
            
            showNotification(`Learn more about ${feature}`, 'info');
            
            // Animate icon
            const icon = this.querySelector('.feature-icon');
            icon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 300);
        });
    });
}

// ===== 6. DEALERSHIP BUTTONS =====
function initDealership() {
    const applyBtn = document.querySelector('.dealership-buttons .btn-primary');
    const learnBtn = document.querySelector('.dealership-buttons .btn-outline');
    
    if (applyBtn) {
        applyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Application form will open soon!', 'success');
        });
    }
    
    if (learnBtn) {
        learnBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('More information sent to your email!', 'info');
        });
    }
}

// Call dealership init
setTimeout(initDealership, 100);

// ===== 7. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.brand-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'brand-notification';
    
    // Set icon based on type
    let icon = 'fa-check-circle';
    let bgColor = '#28a745';
    
    if (type === 'info') {
        icon = 'fa-info-circle';
        bgColor = '#17a2b8';
    } else if (type === 'warning') {
        icon = 'fa-exclamation-triangle';
        bgColor = '#ffc107';
    } else if (type === 'error') {
        icon = 'fa-exclamation-circle';
        bgColor = '#dc3545';
    }
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: ${type === 'warning' ? '#212529' : 'white'};
        padding: 15px 25px;
        border-radius: 50px;
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        animation: slideInRight 0.3s ease;
        cursor: pointer;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
    
    // Click to dismiss
    notification.addEventListener('click', function() {
        this.remove();
    });
}

// ===== 8. ADD ANIMATION STYLES =====
(function addBrandStyles() {
    if (!document.getElementById('brand-styles')) {
        const style = document.createElement('style');
        style.id = 'brand-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .brand-notification {
                transition: all 0.3s ease;
            }
            
            .brand-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .brand-card {
                animation: fadeInUp 0.5s ease;
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 9. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const cards = document.querySelectorAll('.brand-card, .brand-feature-card, .showcase-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
}

// Initialize scroll animations after a delay
setTimeout(initScrollAnimations, 500);

// ===== 10. EXPORT FUNCTIONS =====
window.brandsFunctions = {
    showNotification: showNotification,
    filterBrands: initBrandFilters
};