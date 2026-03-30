// ===== FAQ PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for FAQ page

document.addEventListener('DOMContentLoaded', function() {
    console.log('FAQ page loaded');
    initFAQAccordion();
    initSearch();
    initCategoryTabs();
    initPopularSearches();
    initStillQuestions();
});

// ===== 1. FAQ ACCORDION FUNCTIONALITY =====
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items in same category
            const parentCategory = item.closest('.faq-category');
            if (parentCategory) {
                const categoryItems = parentCategory.querySelectorAll('.faq-item');
                categoryItems.forEach(catItem => {
                    if (catItem !== item && catItem.classList.contains('active')) {
                        catItem.classList.remove('active');
                        const icon = catItem.querySelector('.faq-toggle i');
                        icon.className = 'fas fa-plus';
                    }
                });
            }
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('.faq-toggle i');
            if (item.classList.contains('active')) {
                icon.className = 'fas fa-minus';
                
                // Track FAQ view
                const questionText = this.querySelector('h3').textContent;
                console.log('FAQ viewed:', questionText);
            } else {
                icon.className = 'fas fa-plus';
            }
        });
    });
}

// ===== 2. SEARCH FUNCTIONALITY =====
function initSearch() {
    const searchInput = document.getElementById('faqSearch');
    const searchBtn = document.getElementById('searchBtn');
    const faqItems = document.querySelectorAll('.faq-item');
    const faqCategories = document.querySelectorAll('.faq-category');
    const noResultsTemplate = `
        <div class="no-results">
            <i class="fas fa-search"></i>
            <h3>No questions found</h3>
            <p>Try different keywords or contact our support team</p>
            <a href="contact.html" class="btn-primary">Contact Support</a>
        </div>
    `;
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        let resultsFound = 0;
        
        if (searchTerm === '') {
            // Show all items
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            faqCategories.forEach(cat => {
                cat.style.display = 'block';
            });
            
            // Remove no results message
            const existingNoResults = document.querySelector('.no-results');
            if (existingNoResults) {
                existingNoResults.remove();
            }
            
            return;
        }
        
        // Search through FAQ items
        faqItems.forEach(item => {
            const question = item.querySelector('h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                resultsFound++;
                
                // Highlight matching text (optional)
                highlightText(item, searchTerm);
            } else {
                item.style.display = 'none';
            }
        });
        
        // Hide empty categories
        faqCategories.forEach(cat => {
            const visibleItems = cat.querySelectorAll('.faq-item[style="display: block"]').length;
            if (visibleItems === 0) {
                cat.style.display = 'none';
            } else {
                cat.style.display = 'block';
            }
        });
        
        // Show no results message
        const faqGrid = document.querySelector('.faq-grid');
        let noResultsDiv = document.querySelector('.no-results');
        
        if (resultsFound === 0) {
            if (!noResultsDiv) {
                faqGrid.insertAdjacentHTML('afterend', noResultsTemplate);
            }
        } else {
            if (noResultsDiv) {
                noResultsDiv.remove();
            }
        }
        
        // Show notification
        showNotification(`Found ${resultsFound} results for "${searchTerm}"`, 'info');
    }
    
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    searchBtn.addEventListener('click', performSearch);
}

// Helper function to highlight text (optional)
function highlightText(item, term) {
    // Remove previous highlights
    const highlights = item.querySelectorAll('.highlight');
    highlights.forEach(h => {
        const parent = h.parentNode;
        parent.replaceChild(document.createTextNode(h.textContent), h);
        parent.normalize();
    });
    
    // Add new highlights (simplified - in production use a proper highlighting library)
    if (term.length > 2) {
        // This is a simplified version - for production, use a proper highlighting solution
    }
}

// ===== 3. CATEGORY TABS =====
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.cat-tab');
    const categories = document.querySelectorAll('.faq-category');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            const category = this.dataset.cat;
            
            if (category === 'all') {
                // Show all categories
                categories.forEach(cat => {
                    cat.style.display = 'block';
                    
                    // Animate items
                    const items = cat.querySelectorAll('.faq-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.animation = 'fadeInUp 0.3s ease';
                        }, index * 50);
                    });
                });
                
                showNotification('Showing all questions', 'info');
            } else {
                // Show selected category, hide others
                categories.forEach(cat => {
                    if (cat.dataset.category === category) {
                        cat.style.display = 'block';
                        
                        // Animate items
                        const items = cat.querySelectorAll('.faq-item');
                        items.forEach((item, index) => {
                            setTimeout(() => {
                                item.style.animation = 'fadeInUp 0.3s ease';
                            }, index * 50);
                        });
                    } else {
                        cat.style.display = 'none';
                    }
                });
                
                const categoryName = this.textContent;
                showNotification(`Showing ${categoryName}`, 'success');
            }
            
            // Reset search
            const searchInput = document.getElementById('faqSearch');
            if (searchInput) {
                searchInput.value = '';
            }
        });
    });
}

// ===== 4. POPULAR SEARCHES =====
function initPopularSearches() {
    const popularLinks = document.querySelectorAll('.popular-searches a');
    
    popularLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const searchTerm = this.textContent;
            const searchInput = document.getElementById('faqSearch');
            
            if (searchInput) {
                searchInput.value = searchTerm;
                
                // Trigger search
                const searchEvent = new Event('keyup', { key: 'Enter' });
                searchInput.dispatchEvent(searchEvent);
            }
        });
    });
}

// ===== 5. STILL QUESTIONS SECTION =====
function initStillQuestions() {
    const contactBtn = document.querySelector('.questions-buttons .btn-primary');
    const chatBtn = document.querySelector('.questions-buttons .btn-outline');
    
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Redirecting to contact page...', 'info');
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 1000);
        });
    }
    
    if (chatBtn) {
        chatBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Live chat feature coming soon!', 'info');
        });
    }
}

// ===== 6. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.faq-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'faq-notification';
    
    // Set icon and color
    let icon = 'fa-check-circle';
    let bgColor = '#28a745';
    
    switch(type) {
        case 'success':
            icon = 'fa-check-circle';
            bgColor = '#28a745';
            break;
        case 'info':
            icon = 'fa-info-circle';
            bgColor = '#17a2b8';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            bgColor = '#dc3545';
            break;
    }
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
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

// ===== 7. ADD ANIMATION STYLES =====
(function addFAQStyles() {
    if (!document.getElementById('faq-styles')) {
        const style = document.createElement('style');
        style.id = 'faq-styles';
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
            
            .faq-notification {
                transition: all 0.3s ease;
            }
            
            .faq-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .faq-item {
                animation: fadeInUp 0.5s ease;
            }
            
            .highlight {
                background: var(--primary);
                color: var(--dark);
                padding: 2px 5px;
                border-radius: 3px;
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 8. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const items = document.querySelectorAll('.faq-item, .category-title');
    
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
    
    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease';
        observer.observe(item);
    });
}

// Initialize scroll animations after delay
setTimeout(initScrollAnimations, 500);

// ===== 9. EXPORT FUNCTIONS =====
window.faqFunctions = {
    showNotification: showNotification,
    searchFAQ: initSearch
};