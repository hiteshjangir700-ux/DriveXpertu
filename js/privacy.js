// ===== PRIVACY POLICY PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Privacy Policy page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Privacy Policy page loaded');
    initCookiePreferences();
    initCollectionCards();
    initUsageCards();
    initRightsCards();
    initPrivacyContact();
    initProtectionFeatures();
    initPartnerLogos();
});

// ===== 1. COOKIE PREFERENCES =====
function initCookiePreferences() {
    const saveBtn = document.querySelector('.cookie-save');
    const toggles = document.querySelectorAll('.cookie-toggle input');
    
    if (!saveBtn) return;
    
    // Load saved preferences
    loadCookiePreferences();
    
    saveBtn.addEventListener('click', function() {
        const preferences = {
            essential: true, // Always true
            analytics: document.querySelector('.cookie-type:nth-child(2) input')?.checked || false,
            marketing: document.querySelector('.cookie-type:nth-child(3) input')?.checked || false,
            functional: document.querySelector('.cookie-type:nth-child(4) input')?.checked || false
        };
        
        // Save to localStorage
        localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
        
        // Show notification
        showNotification('Cookie preferences saved successfully!', 'success');
        
        // Update button
        this.innerHTML = 'Saved! <i class="fas fa-check"></i>';
        setTimeout(() => {
            this.innerHTML = 'Save Preferences';
        }, 2000);
    });
    
    // Individual toggle clicks
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const type = this.closest('.cookie-type')?.querySelector('h4')?.textContent;
            showNotification(`${type} preference updated`, 'info');
        });
    });
}

function loadCookiePreferences() {
    const saved = localStorage.getItem('cookiePreferences');
    if (!saved) return;
    
    try {
        const preferences = JSON.parse(saved);
        
        // Set toggles based on saved preferences
        const analyticsToggle = document.querySelector('.cookie-type:nth-child(2) input');
        const marketingToggle = document.querySelector('.cookie-type:nth-child(3) input');
        const functionalToggle = document.querySelector('.cookie-type:nth-child(4) input');
        
        if (analyticsToggle) analyticsToggle.checked = preferences.analytics;
        if (marketingToggle) marketingToggle.checked = preferences.marketing;
        if (functionalToggle) functionalToggle.checked = preferences.functional;
        
    } catch (e) {
        console.error('Error loading cookie preferences:', e);
    }
}

// ===== 2. COLLECTION CARDS INTERACTIONS =====
function initCollectionCards() {
    const cards = document.querySelectorAll('.collection-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.card-icon i');
            icon.style.transform = 'scale(1.2)';
            icon.style.transition = 'transform 0.3s';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.card-icon i');
            icon.style.transform = 'scale(1)';
        });
        
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showNotification(`Viewing: ${title}`, 'info');
        });
    });
}

// ===== 3. USAGE CARDS INTERACTIONS =====
function initUsageCards() {
    const cards = document.querySelectorAll('.usage-item');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            showNotification(`${title}: ${description}`, 'info');
        });
    });
}

// ===== 4. RIGHTS CARDS INTERACTIONS =====
function initRightsCards() {
    const cards = document.querySelectorAll('.right-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const right = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            // Show detailed notification
            showNotification(`${right} - ${description}`, 'success');
            
            // Scroll to contact section
            setTimeout(() => {
                document.querySelector('.privacy-contact').scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }, 1500);
        });
    });
}

// ===== 5. PRIVACY CONTACT INTERACTIONS =====
function initPrivacyContact() {
    const contactMethods = document.querySelectorAll('.contact-method');
    
    contactMethods.forEach(method => {
        method.addEventListener('click', function(e) {
            const type = this.querySelector('span').textContent;
            
            if (type.includes('Live Chat')) {
                e.preventDefault();
                showNotification('Live chat feature coming soon!', 'info');
            } else if (type.includes('@')) {
                // Email - let default behavior work
                showNotification(`Opening email client to ${type}`, 'info');
            } else if (type.includes('+91')) {
                // Phone - let default behavior work
                showNotification(`Calling ${type}`, 'info');
            }
        });
    });
}

// ===== 6. PROTECTION FEATURES =====
function initProtectionFeatures() {
    const features = document.querySelectorAll('.protection-feature');
    
    features.forEach(feature => {
        feature.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            const desc = this.querySelector('p').textContent;
            
            showNotification(`${title}: ${desc}`, 'info');
        });
    });
}

// ===== 7. PARTNER LOGOS =====
function initPartnerLogos() {
    const partners = document.querySelectorAll('.partner-item');
    
    partners.forEach(partner => {
        partner.addEventListener('click', function() {
            const name = this.querySelector('p').textContent;
            showNotification(`Learn more about our partner: ${name}`, 'info');
        });
    });
}

// ===== 8. UPDATES TIMELINE =====
function initUpdatesTimeline() {
    const updates = document.querySelectorAll('.update-item');
    
    updates.forEach(update => {
        update.addEventListener('click', function() {
            const date = this.querySelector('.update-date').textContent;
            const desc = this.querySelector('p').textContent;
            
            showNotification(`${date}: ${desc}`, 'info');
        });
    });
}

// Call updates timeline init
setTimeout(initUpdatesTimeline, 500);

// ===== 9. CHILDREN'S PRIVACY =====
function initChildrenPrivacy() {
    const childrenSection = document.querySelector('.children-privacy');
    
    if (childrenSection) {
        childrenSection.addEventListener('click', function() {
            showNotification('We take children\'s privacy very seriously', 'info');
        });
    }
}

// Call children privacy init
setTimeout(initChildrenPrivacy, 500);

// ===== 10. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.privacy-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'privacy-notification';
    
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

// ===== 11. ADD ANIMATION STYLES =====
(function addPrivacyStyles() {
    if (!document.getElementById('privacy-styles')) {
        const style = document.createElement('style');
        style.id = 'privacy-styles';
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
            
            .privacy-notification {
                transition: all 0.3s ease;
            }
            
            .privacy-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .collection-card, .usage-item, .right-card {
                animation: fadeInUp 0.5s ease;
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 12. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.collection-card, .usage-item, .right-card, .protection-feature, .partner-item');
    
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
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations after delay
setTimeout(initScrollAnimations, 500);

// ===== 13. EXPORT FUNCTIONS =====
window.privacyFunctions = {
    showNotification: showNotification,
    saveCookiePreferences: initCookiePreferences
};