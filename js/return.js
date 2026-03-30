// ===== RETURN POLICY PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Return Policy page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Return Policy page loaded');
    initOverviewCards();
    initPolicySections();
    initMethodCards();
    initStepCards();
    initHelpButtons();
});

// ===== 1. OVERVIEW CARDS INTERACTIONS =====
function initOverviewCards() {
    const cards = document.querySelectorAll('.overview-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showNotification(`Learn more about ${title}`, 'info');
            
            // Scroll to relevant section
            const targetSection = getTargetSection(title);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Helper to find target section based on card title
function getTargetSection(title) {
    const sections = document.querySelectorAll('.policy-section');
    
    if (title.includes('Return')) {
        return sections[0]; // Return Policy section
    } else if (title.includes('Refund')) {
        return sections[1]; // Refund Policy section
    } else if (title.includes('Exchange')) {
        return sections[2]; // Exchange Policy section
    } else if (title.includes('Pickup')) {
        return sections[3]; // Cancellation section
    }
    return null;
}

// ===== 2. POLICY SECTIONS INTERACTIONS =====
function initPolicySections() {
    const policyCards = document.querySelectorAll('.policy-card, .exchange-card, .cancellation-card');
    
    policyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
        
        card.addEventListener('click', function() {
            const title = this.querySelector('h3, h4')?.textContent || 'Policy';
            showNotification(`Viewing: ${title}`, 'info');
        });
    });
}

// ===== 3. REFUND METHOD CARDS =====
function initMethodCards() {
    const methodCards = document.querySelectorAll('.method-card');
    
    methodCards.forEach(card => {
        card.addEventListener('click', function() {
            const method = this.querySelector('h4').textContent;
            const time = this.querySelector('.time').textContent;
            
            showNotification(`${method}: Refund in ${time}`, 'success');
        });
    });
}

// ===== 4. STEP CARDS INTERACTIONS =====
function initStepCards() {
    const stepCards = document.querySelectorAll('.step-card');
    
    stepCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const stepNum = index + 1;
            const stepTitle = this.querySelector('h3').textContent;
            
            showNotification(`Step ${stepNum}: ${stepTitle}`, 'info');
            
            // Add temporary highlight
            this.style.backgroundColor = 'rgba(197, 165, 114, 0.1)';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 500);
        });
    });
    
    // Process steps in banner
    const processSteps = document.querySelectorAll('.step');
    processSteps.forEach((step, index) => {
        step.addEventListener('click', function() {
            const stepNum = index + 1;
            const stepTitle = this.querySelector('h4').textContent;
            
            showNotification(`Step ${stepNum}: ${stepTitle}`, 'info');
        });
    });
}

// ===== 5. HELP BUTTONS =====
function initHelpButtons() {
    const contactBtn = document.querySelector('.help-buttons .btn-primary');
    const faqBtn = document.querySelector('.help-buttons .btn-outline');
    
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Redirecting to Contact page...', 'info');
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 1000);
        });
    }
    
    if (faqBtn) {
        faqBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Opening FAQ page...', 'info');
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 1000);
        });
    }
}

// ===== 6. RETURN PROCESS BUTTON =====
function initReturnButton() {
    const returnBtn = document.querySelector('.process-content .btn-primary');
    
    if (returnBtn) {
        returnBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Starting return process...', 'success');
            
            // Simulate return initiation
            this.innerHTML = 'Processing... <i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                this.innerHTML = 'Start Return <i class="fas fa-arrow-right"></i>';
                showNotification('Please login to your account to continue', 'info');
                
                // Redirect to login page (simulated)
                setTimeout(() => {
                    window.location.href = 'contact.html';
                }, 1500);
            }, 2000);
        });
    }
}

// Call return button init
setTimeout(initReturnButton, 500);

// ===== 7. TABLE ROW INTERACTIONS =====
function initTableRows() {
    const rows = document.querySelectorAll('.conditions-table tbody tr');
    
    rows.forEach(row => {
        row.addEventListener('click', function() {
            const condition = this.cells[0].textContent;
            const eligible = this.cells[1].textContent;
            
            showNotification(`${condition}: ${eligible} for return`, 'info');
        });
        
        row.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
}

// Call table rows init
setTimeout(initTableRows, 500);

// ===== 8. NOTES CARD INTERACTION =====
function initNotesCard() {
    const notesCard = document.querySelector('.notes-card');
    
    if (notesCard) {
        notesCard.addEventListener('click', function() {
            showNotification('Important terms and conditions', 'info');
        });
    }
}

// Call notes card init
setTimeout(initNotesCard, 500);

// ===== 9. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.return-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'return-notification';
    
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

// ===== 10. ADD ANIMATION STYLES =====
(function addReturnStyles() {
    if (!document.getElementById('return-styles')) {
        const style = document.createElement('style');
        style.id = 'return-styles';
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
            
            .return-notification {
                transition: all 0.3s ease;
            }
            
            .return-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .overview-card, .policy-card, .method-card, .step-card {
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

// ===== 11. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.policy-section, .overview-card, .step-card, .exchange-card, .cancellation-card');
    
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

// ===== 12. EXPORT FUNCTIONS =====
window.returnFunctions = {
    showNotification: showNotification,
    startReturn: initReturnButton
};