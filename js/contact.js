// ===== CONTACT PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Contact page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Contact page loaded');
    initContactForm();
    initFAQ();
    initInfoCards();
    initTeamCards();
    initQuickButtons();
    initMapInteraction();
});

// ===== 1. CONTACT FORM HANDLING =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!validateForm(formData)) {
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Success message
            showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Log form data (for debugging)
            console.log('Form submitted:', formData);
        }, 2000);
    });
    
    // Input validation on blur
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

// Form validation
function validateForm(data) {
    // Name validation
    if (!data.name || data.name.trim().length < 3) {
        showNotification('Please enter a valid name (minimum 3 characters)', 'error');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    // Phone validation (optional)
    if (data.phone && data.phone.length < 10) {
        showNotification('Please enter a valid 10-digit phone number', 'error');
        return false;
    }
    
    // Subject validation
    if (!data.subject) {
        showNotification('Please select a subject', 'error');
        return false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showNotification('Please enter a message (minimum 10 characters)', 'error');
        return false;
    }
    
    return true;
}

// Individual field validation
function validateField(field) {
    const value = field.value.trim();
    
    switch(field.id) {
        case 'name':
            if (value.length < 3) {
                showFieldError(field, 'Name must be at least 3 characters');
            } else {
                clearFieldError(field);
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, 'Invalid email address');
            } else {
                clearFieldError(field);
            }
            break;
            
        case 'phone':
            if (value && value.length < 10) {
                showFieldError(field, 'Phone must be 10 digits');
            } else {
                clearFieldError(field);
            }
            break;
            
        case 'message':
            if (value.length < 10) {
                showFieldError(field, 'Message too short');
            } else {
                clearFieldError(field);
            }
            break;
    }
}

// Show field error
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    let errorDiv = formGroup.querySelector('.error-message');
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        formGroup.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
    errorDiv.style.color = 'var(--danger)';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '5px';
    
    field.style.borderColor = 'var(--danger)';
}

// Clear field error
function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorDiv = formGroup.querySelector('.error-message');
    
    if (errorDiv) {
        errorDiv.remove();
    }
    
    field.style.borderColor = 'var(--gray-300)';
}

// ===== 2. FAQ ACCORDION =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('.faq-toggle i');
            if (item.classList.contains('active')) {
                icon.className = 'fas fa-minus';
            } else {
                icon.className = 'fas fa-plus';
            }
        });
    });
}

// ===== 3. INFO CARDS INTERACTIONS =====
function initInfoCards() {
    const infoCards = document.querySelectorAll('.info-card');
    
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.info-icon i');
            icon.style.transform = 'scale(1.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.info-icon i');
            icon.style.transform = 'scale(1)';
        });
        
        // Click on links inside cards
        const links = card.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const linkType = this.classList.contains('chat-link') ? 'chat' : 'link';
                
                if (linkType === 'chat') {
                    e.preventDefault();
                    showNotification('Live chat feature coming soon!', 'info');
                } else {
                    // For phone and email, let default behavior work
                    const text = this.textContent;
                    showNotification(`Connecting to ${text}...`, 'info');
                }
            });
        });
    });
}

// ===== 4. TEAM CARDS INTERACTIONS =====
function initTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on contact links
            if (e.target.closest('a')) return;
            
            const name = this.querySelector('h3').textContent;
            const position = this.querySelector('.team-position').textContent;
            
            showNotification(`${name} - ${position}`, 'info');
        });
        
        // Contact links
        const contactLinks = card.querySelectorAll('.team-contact a');
        contactLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const icon = this.querySelector('i');
                const type = icon.classList.contains('fa-phone') ? 'call' :
                            icon.classList.contains('fa-envelope') ? 'email' : 'whatsapp';
                
                const memberName = card.querySelector('h3').textContent;
                
                if (type === 'call') {
                    showNotification(`Calling ${memberName}...`, 'info');
                } else if (type === 'email') {
                    showNotification(`Opening email to ${memberName}`, 'info');
                } else {
                    showNotification(`Opening WhatsApp chat with ${memberName}`, 'success');
                }
            });
        });
    });
}

// ===== 5. QUICK BUTTONS =====
function initQuickButtons() {
    const quickBtns = document.querySelectorAll('.quick-btn');
    
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const type = this.classList.contains('whatsapp') ? 'whatsapp' :
                        this.classList.contains('chat') ? 'chat' : 'call';
            
            if (type === 'chat') {
                showNotification('Live chat feature coming soon!', 'info');
            } else if (type === 'whatsapp') {
                showNotification('Opening WhatsApp...', 'success');
                // Actually open WhatsApp
                window.open('https://wa.me/919876543210', '_blank');
            } else {
                showNotification('Calling support...', 'info');
                // Actually open phone dialer
                window.location.href = 'tel:+919876543210';
            }
        });
    });
}

// ===== 6. MAP INTERACTION =====
function initMapInteraction() {
    const mapContainer = document.querySelector('.map-container');
    
    if (mapContainer) {
        mapContainer.addEventListener('click', function() {
            showNotification('Opening Google Maps...', 'info');
        });
    }
}

// ===== 7. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.contact-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'contact-notification';
    
    // Set icon and color based on type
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
        case 'warning':
            icon = 'fa-exclamation-triangle';
            bgColor = '#ffc107';
            break;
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
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
    
    // Click to dismiss
    notification.addEventListener('click', function() {
        this.remove();
    });
}

// ===== 8. ADD ANIMATION STYLES =====
(function addContactStyles() {
    if (!document.getElementById('contact-styles')) {
        const style = document.createElement('style');
        style.id = 'contact-styles';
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
            
            .contact-notification {
                transition: all 0.3s ease;
            }
            
            .contact-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .info-card, .team-card, .faq-item {
                animation: fadeInUp 0.5s ease;
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 9. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.info-card, .team-card, .faq-item, .contact-form-wrapper, .map-container');
    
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

// Initialize scroll animations after a delay
setTimeout(initScrollAnimations, 500);

// ===== 10. EXPORT FUNCTIONS =====
window.contactFunctions = {
    showNotification: showNotification,
    validateForm: validateForm
};