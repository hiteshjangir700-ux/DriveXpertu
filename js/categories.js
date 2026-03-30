// ===== CATEGORIES PAGE SPECIFIC JAVASCRIPT =====
// This file works with your existing script.js

document.addEventListener('DOMContentLoaded', function() {
    initPopularCategoriesSlider();
    initCategoryHover();
    initBrandHover();
    initCategoryLinks();
    initFeaturedBanner();
});

// ===== POPULAR CATEGORIES SLIDER =====
function initPopularCategoriesSlider() {
    const swiper = new Swiper('.popular-categories-slider', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            1024: {
                slidesPerView: 4,
            },
        },
    });
}

// ===== CATEGORY HOVER EFFECTS =====
function initCategoryHover() {
    const categoryCards = document.querySelectorAll('.category-main-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.category-overlay');
            const link = this.querySelector('.category-link');
            
            if (overlay) {
                overlay.style.background = 'linear-gradient(to top, rgba(197, 165, 114, 0.9), transparent)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.category-overlay');
            
            if (overlay) {
                overlay.style.background = 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)';
            }
        });
    });
}

// ===== BRAND CATEGORY HOVER =====
function initBrandHover() {
    const brandCards = document.querySelectorAll('.brand-category-card');
    
    brandCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1)';
                img.style.transition = 'var(--transition)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
        
        // Click on brand card
        card.addEventListener('click', function() {
            const brandName = this.querySelector('h4').textContent;
            const category = this.querySelector('p').textContent;
            showNotification(`Showing ${brandName} products in ${category}`, 'info');
            
            // Redirect to products page with brand filter (simulated)
            setTimeout(() => {
                window.location.href = 'products.html?brand=' + brandName.toLowerCase();
            }, 1500);
        });
    });
}

// ===== CATEGORY LINKS =====
function initCategoryLinks() {
    // Main category links
    const categoryLinks = document.querySelectorAll('.category-link, .view-all-link');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get category info
            const parentCard = this.closest('.category-main-card');
            if (parentCard) {
                const categoryName = parentCard.querySelector('.category-overlay h3').textContent;
                showNotification(`Loading ${categoryName} products...`, 'info');
                
                // Simulate navigation
                setTimeout(() => {
                    window.location.href = 'products.html?category=' + categoryName.toLowerCase();
                }, 1000);
            } else {
                // For standalone links
                const text = this.closest('.featured-content') ? 
                    this.closest('.featured-content').querySelector('h2').textContent : 
                    'Category';
                showNotification(`Loading ${text}...`, 'info');
            }
        });
    });
    
    // Subcategory links
    const subcategoryLinks = document.querySelectorAll('.category-subcategories ul li a');
    
    subcategoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const subcategoryName = this.childNodes[0].textContent.trim();
            const productCount = this.querySelector('span').textContent;
            
            showNotification(`Showing ${subcategoryName} (${productCount} products)`, 'success');
            
            // Simulate navigation
            setTimeout(() => {
                window.location.href = 'products.html?subcategory=' + subcategoryName.toLowerCase().replace(' ', '-');
            }, 1000);
        });
    });
}

// ===== FEATURED BANNER =====
function initFeaturedBanner() {
    const featuredBanner = document.querySelector('.featured-banner');
    
    if (featuredBanner) {
        featuredBanner.addEventListener('click', function() {
            const categoryName = this.querySelector('.featured-content h2').textContent;
            showNotification(`Shop ${categoryName} with up to 40% off!`, 'success');
            
            // Simulate navigation
            setTimeout(() => {
                window.location.href = 'products.html?category=interior&offer=40';
            }, 1000);
        });
    }
}

// ===== FEATURE CARDS CLICK =====
document.querySelectorAll('.feature-category-card').forEach(card => {
    card.addEventListener('click', function() {
        const feature = this.querySelector('h3').textContent;
        showNotification(`Learn more about ${feature}`, 'info');
    });
});

// ===== POPULAR CATEGORY CARDS CLICK =====
document.querySelectorAll('.popular-category-card').forEach(card => {
    card.addEventListener('click', function() {
        const categoryName = this.querySelector('h4').textContent;
        const productCount = this.querySelector('p').textContent;
        
        showNotification(`Viewing ${categoryName} - ${productCount}`, 'success');
        
        // Simulate navigation
        setTimeout(() => {
            window.location.href = 'products.html?category=' + categoryName.toLowerCase().replace(' ', '-');
        }, 1000);
    });
});

// ===== NOTIFICATION FUNCTION (reusing from main script) =====
function showNotification(message, type = 'success') {
    // Check if main notification function exists
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
        return;
    }
    
    // Fallback notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : type === 'info' ? 'var(--info)' : 'var(--warning)'};
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
        box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add slideOutRight animation if not exists
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);