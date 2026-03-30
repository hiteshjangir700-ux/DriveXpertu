// ===== TERMS & CONDITIONS PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Terms & Conditions page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Terms & Conditions page loaded');
    initAcceptanceButtons();
    initQuickNavigation();
    initSummaryCheckbox();
    initTermsSections();
    initContactLinks();
});

// ===== 1. ACCEPTANCE BUTTONS =====
function initAcceptanceButtons() {
    const acceptBtn = document.getElementById('acceptTerms');
    const declineBtn = document.querySelector('.acceptance-actions .btn-outline');
    
    if (acceptBtn) {
        acceptBtn.addEventListener('click', function() {
            // Save acceptance to localStorage
            localStorage.setItem('termsAccepted', 'true');
            localStorage.setItem('termsAcceptanceDate', new Date().toISOString());
            
            // Show notification
            showNotification('Thank you for accepting our Terms & Conditions!', 'success');
            
            // Button animation
            this.innerHTML = 'Accepted! <i class="fas fa-check"></i>';
            setTimeout(() => {
                this.innerHTML = 'I Accept';
            }, 2000);
        });
    }
    
    if (declineBtn) {
        declineBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('You must accept Terms to continue using our services', 'warning');
            
            // Highlight accept button
            acceptBtn.style.transform = 'scale(1.1)';
            acceptBtn.style.boxShadow = '0 0 20px var(--primary)';
            
            setTimeout(() => {
                acceptBtn.style.transform = 'scale(1)';
                acceptBtn.style.boxShadow = 'none';
            }, 1000);
        });
    }
}

// ===== 2. QUICK NAVIGATION =====
function initQuickNavigation() {
    const quickLinks = document.querySelectorAll('.quick-links a');
    
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Smooth scroll to section
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Highlight section
                targetSection.style.transition = 'all 0.3s';
                targetSection.style.backgroundColor = 'rgba(197, 165, 114, 0.1)';
                
                setTimeout(() => {
                    targetSection.style.backgroundColor = '';
                }, 1000);
                
                // Show notification
                const sectionName = this.textContent;
                showNotification(`Navigating to: ${sectionName}`, 'info');
            }
        });
    });
}

// ===== 3. SUMMARY CHECKBOX =====
function initSummaryCheckbox() {
    const checkbox = document.getElementById('agreeSummary');
    const confirmBtn = document.getElementById('acceptSummary');
    
    if (!checkbox || !confirmBtn) return;
    
    // Enable/disable confirm button based on checkbox
    checkbox.addEventListener('change', function() {
        confirmBtn.disabled = !this.checked;
        
        if (this.checked) {
            confirmBtn.style.opacity = '1';
            confirmBtn.style.cursor = 'pointer';
        } else {
            confirmBtn.style.opacity = '0.5';
            confirmBtn.style.cursor = 'not-allowed';
        }
    });
    
    // Confirm button click
    confirmBtn.addEventListener('click', function() {
        if (!checkbox.checked) {
            showNotification('Please check the box to confirm your agreement', 'warning');
            return;
        }
        
        showNotification('Thank you for confirming! Your agreement has been recorded.', 'success');
        
        // Save to localStorage
        localStorage.setItem('summaryAgreed', 'true');
        
        // Button animation
        this.innerHTML = 'Confirmed! <i class="fas fa-check"></i>';
        setTimeout(() => {
            this.innerHTML = 'Confirm Acceptance';
        }, 2000);
    });
    
    // Initial state
    confirmBtn.disabled = !checkbox.checked;
    confirmBtn.style.opacity = checkbox.checked ? '1' : '0.5';
}

// ===== 4. TERMS SECTIONS INTERACTIONS =====
function initTermsSections() {
    const sections = document.querySelectorAll('.terms-section');
    
    sections.forEach(section => {
        // Section click
        section.addEventListener('click', function(e) {
            // Don't trigger if clicking on a link
            if (e.target.tagName === 'A') return;
            
            const title = this.querySelector('h2').textContent;
            showNotification(`Viewing: ${title}`, 'info');
        });
        
        // Hover effects on lists
        const listItems = section.querySelectorAll('ul li');
        listItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.color = 'var(--primary)';
                this.style.transition = 'color 0.3s';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.color = '';
            });
        });
    });
}

// ===== 5. CONTACT LINKS =====
function initContactLinks() {
    const contactRows = document.querySelectorAll('.contact-row');
    
    contactRows.forEach(row => {
        row.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const text = this.querySelector('span').textContent;
            
            if (icon.classList.contains('fa-envelope')) {
                // Email
                showNotification(`Opening email client to ${text}`, 'info');
                window.location.href = `mailto:${text}`;
            } else if (icon.classList.contains('fa-phone')) {
                // Phone
                showNotification(`Calling ${text}`, 'info');
                window.location.href = `tel:${text.replace(/\s/g, '')}`;
            } else {
                // Address
                showNotification(`Address: ${text}`, 'info');
            }
        });
    });
}

// ===== 6. TERMS NOTES INTERACTIONS =====
function initTermsNotes() {
    const notes = document.querySelectorAll('.terms-note');
    
    notes.forEach(note => {
        note.addEventListener('click', function() {
            const text = this.querySelector('p').textContent;
            showNotification(`Important: ${text}`, 'info');
        });
    });
}

// Call terms notes init
setTimeout(initTermsNotes, 500);

// ===== 7. CHECK PREVIOUS ACCEPTANCE =====
function checkPreviousAcceptance() {
    const accepted = localStorage.getItem('termsAccepted');
    const acceptBtn = document.getElementById('acceptTerms');
    
    if (accepted === 'true' && acceptBtn) {
        // Change button text
        acceptBtn.innerHTML = 'Already Accepted <i class="fas fa-check-circle"></i>';
        acceptBtn.style.background = 'var(--success)';
        acceptBtn.style.cursor = 'default';
        acceptBtn.disabled = true;
        
        // Show date if available
        const acceptanceDate = localStorage.getItem('termsAcceptanceDate');
        if (acceptanceDate) {
            const date = new Date(acceptanceDate);
            const formattedDate = date.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
            
            // Add date note
            const wrapper = document.querySelector('.acceptance-wrapper');
            if (wrapper) {
                const dateNote = document.createElement('p');
                dateNote.className = 'acceptance-date';
                dateNote.innerHTML = `<i class="fas fa-clock"></i> Accepted on: ${formattedDate}`;
                dateNote.style.cssText = `
                    margin-top: 15px;
                    color: var(--gray-600);
                    font-size: 13px;
                `;
                wrapper.appendChild(dateNote);
            }
        }
    }
}

// Call check previous acceptance
setTimeout(checkPreviousAcceptance, 500);

// ===== 8. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.terms-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'terms-notification';
    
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
        case 'warning':
            icon = 'fa-exclamation-triangle';
            bgColor = '#ffc107';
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

// ===== 9. ADD ANIMATION STYLES =====
(function addTermsStyles() {
    if (!document.getElementById('terms-styles')) {
        const style = document.createElement('style');
        style.id = 'terms-styles';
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
            
            .terms-notification {
                transition: all 0.3s ease;
            }
            
            .terms-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .terms-section {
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

// ===== 10. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.terms-section, .summary-item');
    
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

// ===== 11. EXPORT FUNCTIONS =====
window.termsFunctions = {
    showNotification: showNotification,
    acceptTerms: initAcceptanceButtons
};