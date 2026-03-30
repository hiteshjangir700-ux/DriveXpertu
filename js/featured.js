// ===== FEATURED PAGE SPECIFIC JAVASCRIPT =====
// Timer ke saath complete working version

document.addEventListener('DOMContentLoaded', function() {
    console.log('Featured page loaded');
    initTabs();
    initOfferTimer(); // Timer function call
    initOfferCodes();
    initDealProgress();
    initFeaturedInteractions();
    initWishlist();
    initQuickView();
});

// ===== 1. TIMER FUNCTION (FIXED) =====
function initOfferTimer() {
    console.log('Timer initializing...');
    
    // Get timer elements
    const daysElement = document.querySelector('.days');
    const hoursElement = document.querySelector('.hours');
    const minutesElement = document.querySelector('.minutes');
    const secondsElement = document.querySelector('.seconds');
    const timerContainer = document.querySelector('.offer-timer');
    
    // Check if timer elements exist
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        console.log('Timer elements not found');
        return;
    }
    
    console.log('Timer elements found, starting countdown...');
    
    // Set countdown date (2 days from now)
    const countDownDate = new Date();
    countDownDate.setDate(countDownDate.getDate() + 2);
    countDownDate.setHours(23, 59, 59); // Set to end of day
    
    // Update every second
    const timer = setInterval(function() {
        // Get current date and time
        const now = new Date().getTime();
        const targetDate = countDownDate.getTime();
        const distance = targetDate - now;
        
        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Format with leading zeros
        const formattedDays = days < 10 ? '0' + days : days;
        const formattedHours = hours < 10 ? '0' + hours : hours;
        const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
        const formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
        
        // Display the result
        daysElement.textContent = formattedDays;
        hoursElement.textContent = formattedHours;
        minutesElement.textContent = formattedMinutes;
        secondsElement.textContent = formattedSeconds;
        
        // Debug log
        console.log(`Timer: ${formattedDays}:${formattedHours}:${formattedMinutes}:${formattedSeconds}`);
        
        // If the countdown is over
        if (distance < 0) {
            clearInterval(timer);
            if (timerContainer) {
                timerContainer.innerHTML = '<h3 style="color: var(--primary);">🎉 Offer Ended!</h3>';
            }
            console.log('Timer ended');
        }
    }, 1000); // Update every second
}

// ===== 2. TABS FUNCTIONALITY =====
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (!tabBtns.length) {
        console.log('Tab buttons not found');
        return;
    }
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get tab id
            const tabId = this.dataset.tab;
            
            if (!tabId) {
                console.log('Tab ID not found');
                return;
            }
            
            console.log('Switching to tab:', tabId);
            
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
                content.style.display = 'none';
            });
            
            // Show selected tab content
            const activeContent = document.getElementById(tabId);
            if (activeContent) {
                activeContent.classList.add('active');
                activeContent.style.display = 'block';
            }
            
            // Show notification
            showNotification(`Showing ${this.textContent}`, 'info');
        });
    });
    
    // Activate first tab by default
    const firstTab = document.querySelector('.tab-btn.active');
    if (firstTab) {
        const firstTabId = firstTab.dataset.tab;
        const firstContent = document.getElementById(firstTabId);
        if (firstContent) {
            firstContent.style.display = 'block';
        }
    }
}

// ===== 3. OFFER CODES COPY =====
function initOfferCodes() {
    const copyButtons = document.querySelectorAll('.offer-card .btn-outline');
    
    copyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const offerCard = this.closest('.offer-card');
            if (!offerCard) return;
            
            const codeElement = offerCard.querySelector('.offer-code');
            if (!codeElement) return;
            
            const code = codeElement.textContent.trim();
            
            // Copy to clipboard
            navigator.clipboard.writeText(code).then(() => {
                // Save original text
                const originalText = this.textContent;
                
                // Change button text
                this.textContent = '✅ Copied!';
                this.style.background = 'var(--success)';
                this.style.color = 'white';
                this.style.border = 'none';
                
                // Show notification
                showNotification(`Code ${code} copied!`, 'success');
                
                // Reset button after 2 seconds
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                    this.style.color = '';
                    this.style.border = '';
                }, 2000);
                
            }).catch(err => {
                console.error('Copy failed:', err);
                showNotification('Failed to copy code', 'error');
            });
        });
    });
}

// ===== 4. DEAL PROGRESS ANIMATION =====
function initDealProgress() {
    const progressBar = document.querySelector('.deal-progress .progress-bar');
    const dealCard = document.querySelector('.deal-card');
    
    if (!progressBar || !dealCard) return;
    
    // Set initial width
    progressBar.style.width = '75%';
    
    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBar.style.transition = 'width 1.5s ease';
                progressBar.style.width = '75%';
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(dealCard);
}

// ===== 5. FEATURED PRODUCT INTERACTIONS =====
function initFeaturedInteractions() {
    // Product card click
    document.querySelectorAll('.featured-product-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on button
            if (e.target.classList.contains('add-to-cart-btn') || 
                e.target.classList.contains('quick-view-btn') ||
                e.target.classList.contains('wishlist-btn') ||
                e.target.closest('button')) {
                return;
            }
            
            const productName = this.querySelector('h3')?.textContent || 'Product';
            showNotification(`Viewing ${productName}`, 'info');
        });
    });
    
    // Add to cart buttons
    document.querySelectorAll('.featured-product-card .add-to-cart-btn, .limited-card .btn-primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const productCard = this.closest('.featured-product-card, .limited-card');
            if (!productCard) return;
            
            const productName = productCard.querySelector('h3')?.textContent || 'Product';
            const productPrice = productCard.querySelector('.current')?.textContent || '₹0';
            const productImage = productCard.querySelector('img')?.src || '';
            
            // Create product object
            const product = {
                id: Date.now() + Math.random(),
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            };
            
            // Add to cart (if function exists)
            if (typeof addToCart === 'function') {
                addToCart(product);
            }
            
            // Button animation
            const originalText = this.innerHTML;
            this.innerHTML = '✅ Added!';
            this.style.background = 'var(--success)';
            this.style.color = 'white';
            
            showNotification(`${productName} added to cart!`, 'success');
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
                this.style.color = '';
            }, 2000);
        });
    });
    
    // Limited edition cards
    document.querySelectorAll('.limited-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON') return;
            
            const productName = this.querySelector('h3')?.textContent || 'Limited Edition';
            showNotification(`${productName} - Limited stock!`, 'info');
        });
    });
    
    // Trending cards
    document.querySelectorAll('.trending-card').forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('h4')?.textContent || 'Trending';
            showNotification(`${productName} is trending today`, 'info');
        });
    });
    
    // Brand cards
    document.querySelectorAll('.brand-show-card').forEach(card => {
        card.addEventListener('click', function() {
            const brandName = this.querySelector('h4')?.textContent || 'Brand';
            showNotification(`Viewing ${brandName} products`, 'info');
        });
    });
}

// ===== 6. WISHLIST FUNCTIONALITY =====
function initWishlist() {
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = 'var(--danger)';
                showNotification('Added to wishlist!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
                showNotification('Removed from wishlist!', 'info');
            }
            
            // Animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// ===== 7. QUICK VIEW FUNCTIONALITY =====
function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const modal = document.getElementById('quickViewModal');
    const closeBtn = document.querySelector('.close-modal');
    const modalBody = document.querySelector('.modal-body');
    
    if (!modal || !closeBtn || !modalBody) return;
    
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const productCard = this.closest('.featured-product-card');
            if (!productCard) return;
            
            // Get product details
            const productName = productCard.querySelector('h3')?.textContent || 'Product';
            const productPrice = productCard.querySelector('.current')?.textContent || '₹0';
            const productOriginal = productCard.querySelector('.original')?.textContent || '';
            const productImage = productCard.querySelector('img')?.src || '';
            const productRating = productCard.querySelector('.product-rating')?.innerHTML || '';
            
            // Set modal content
            modalBody.innerHTML = `
                <div class="quick-view-content">
                    <div class="quick-view-image">
                        <img src="${productImage}" alt="${productName}">
                    </div>
                    <div class="quick-view-details">
                        <h2>${productName}</h2>
                        <div class="quick-view-rating">${productRating}</div>
                        <div class="quick-view-price">
                            <span class="current">${productPrice}</span>
                            ${productOriginal ? `<span class="original">${productOriginal}</span>` : ''}
                        </div>
                        <p class="quick-view-description">
                            Premium quality product from DriveXpert. Features include:
                        </p>
                        <div class="quick-view-features">
                            <ul>
                                <li><i class="fas fa-check"></i> Premium Quality</li>
                                <li><i class="fas fa-check"></i> 2.5 Year Warranty</li>
                                <li><i class="fas fa-check"></i> Easy Installation</li>
                                <li><i class="fas fa-check"></i> Free Shipping</li>
                            </ul>
                        </div>
                        <div class="quick-view-actions">
                            <button class="btn-primary quick-add-cart">Add to Cart</button>
                            <button class="btn-outline quick-buy">Buy Now</button>
                        </div>
                    </div>
                </div>
            `;
            
            // Show modal
            modal.style.display = 'flex';
            
            // Quick add to cart
            const quickAddBtn = modalBody.querySelector('.quick-add-cart');
            if (quickAddBtn) {
                quickAddBtn.addEventListener('click', function() {
                    const addToCartBtn = productCard.querySelector('.add-to-cart-btn');
                    if (addToCartBtn) {
                        addToCartBtn.click();
                    }
                    modal.style.display = 'none';
                });
            }
            
            // Quick buy
            const quickBuyBtn = modalBody.querySelector('.quick-buy');
            if (quickBuyBtn) {
                quickBuyBtn.addEventListener('click', function() {
                    showNotification('Proceeding to checkout...', 'info');
                    modal.style.display = 'none';
                });
            }
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close on outside click
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ===== 8. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set icon based on type
    let icon = 'fa-check-circle';
    if (type === 'info') icon = 'fa-info-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';
    if (type === 'warning') icon = 'fa-exclamation-triangle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'info' ? '#17a2b8' : type === 'warning' ? '#ffc107' : '#dc3545'};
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

// ===== 9. ADD STYLES IF NOT EXISTS =====
(function addStyles() {
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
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
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .notification {
                transition: all 0.3s ease;
            }
            
            .notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .quick-view-content {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 30px;
            }
            
            .quick-view-image img {
                width: 100%;
                height: auto;
                border-radius: 10px;
            }
            
            .quick-view-details h2 {
                font-size: 24px;
                margin-bottom: 15px;
                font-family: 'Clash Display', sans-serif;
            }
            
            .quick-view-rating {
                color: #FFD700;
                margin-bottom: 15px;
            }
            
            .quick-view-price {
                margin-bottom: 20px;
            }
            
            .quick-view-price .current {
                font-size: 28px;
                font-weight: 700;
                color: var(--primary);
            }
            
            .quick-view-price .original {
                font-size: 18px;
                color: var(--gray-500);
                text-decoration: line-through;
                margin-left: 10px;
            }
            
            .quick-view-features ul {
                list-style: none;
                margin: 20px 0;
            }
            
            .quick-view-features li {
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .quick-view-features li i {
                color: var(--success);
            }
            
            .quick-view-actions {
                display: flex;
                gap: 15px;
            }
            
            @media (max-width: 768px) {
                .quick-view-content {
                    grid-template-columns: 1fr;
                }
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 10. EXPORT FOR GLOBAL USE =====
window.featuredFunctions = {
    showNotification: showNotification,
    initOfferTimer: initOfferTimer
};