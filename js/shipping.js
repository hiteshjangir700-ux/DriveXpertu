// ===== SHIPPING POLICY PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for Shipping Policy page

document.addEventListener('DOMContentLoaded', function() {
    console.log('Shipping page loaded');
    initShippingFAQs();
    initTrackingDemo();
    initOverviewCards();
    initMethodCards();
    initPartnerLogos();
    initTimelineHover();
});

// ===== 1. SHIPPING FAQS ACCORDION =====
function initShippingFAQs() {
    const faqItems = document.querySelectorAll('.faq-mini-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-mini-question');
        
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ===== 2. TRACKING DEMO =====
function initTrackingDemo() {
    const trackBtn = document.querySelector('.tracking-demo-box .btn-primary');
    const trackInput = document.querySelector('.tracking-demo-box input');
    
    if (!trackBtn || !trackInput) return;
    
    trackBtn.addEventListener('click', function() {
        const orderId = trackInput.value.trim();
        
        if (!orderId) {
            showNotification('Please enter an order ID', 'error');
            return;
        }
        
        // Validate order ID format (DX + 8 digits)
        const orderIdRegex = /^DX\d{8}$/;
        
        if (!orderIdRegex.test(orderId)) {
            showNotification('Invalid order ID format. Use DX followed by 8 digits (e.g., DX12345678)', 'error');
            return;
        }
        
        // Simulate tracking lookup
        showNotification(`Tracking order ${orderId}...`, 'info');
        
        // Simulate API call
        setTimeout(() => {
            // Random status for demo
            const statuses = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            
            showNotification(`Order ${orderId}: ${randomStatus}`, 'success');
            
            // Show detailed tracking info
            showTrackingDetails(orderId, randomStatus);
        }, 1500);
    });
    
    // Enter key support
    trackInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            trackBtn.click();
        }
    });
}

// Show tracking details modal
function showTrackingDetails(orderId, status) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'tracking-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 100000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Get current date for timeline
    const today = new Date();
    const orderDate = new Date(today);
    orderDate.setDate(today.getDate() - 2);
    const shippedDate = new Date(today);
    shippedDate.setDate(today.getDate() - 1);
    
    const formatDate = (date) => {
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };
    
    modal.innerHTML = `
        <div class="tracking-modal-content" style="
            background: white;
            max-width: 500px;
            width: 90%;
            border-radius: 20px;
            padding: 40px;
            position: relative;
        ">
            <button class="close-modal" style="
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: var(--gray-600);
            ">&times;</button>
            
            <h3 style="font-size: 24px; margin-bottom: 10px;">Tracking Details</h3>
            <p style="color: var(--gray-600); margin-bottom: 30px;">Order ID: ${orderId}</p>
            
            <div class="tracking-timeline" style="margin-bottom: 30px;">
                <div class="timeline-step ${status !== 'Order Confirmed' ? 'completed' : ''}" style="display: flex; gap: 15px; margin-bottom: 20px;">
                    <div style="width: 30px; height: 30px; background: ${status !== 'Order Confirmed' ? 'var(--primary)' : 'var(--gray-300)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-check" style="color: ${status !== 'Order Confirmed' ? 'var(--dark)' : 'var(--gray-500)'}; font-size: 14px;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 16px; margin-bottom: 5px;">Order Confirmed</h4>
                        <p style="color: var(--gray-600); font-size: 14px;">${formatDate(orderDate)}</p>
                    </div>
                </div>
                
                <div class="timeline-step ${status === 'Shipped' || status === 'Out for Delivery' || status === 'Delivered' ? 'completed' : ''}" style="display: flex; gap: 15px; margin-bottom: 20px;">
                    <div style="width: 30px; height: 30px; background: ${status === 'Shipped' || status === 'Out for Delivery' || status === 'Delivered' ? 'var(--primary)' : 'var(--gray-300)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-truck" style="color: ${status === 'Shipped' || status === 'Out for Delivery' || status === 'Delivered' ? 'var(--dark)' : 'var(--gray-500)'}; font-size: 14px;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 16px; margin-bottom: 5px;">Shipped</h4>
                        <p style="color: var(--gray-600); font-size: 14px;">${status === 'Shipped' || status === 'Out for Delivery' || status === 'Delivered' ? formatDate(shippedDate) : 'Pending'}</p>
                    </div>
                </div>
                
                <div class="timeline-step ${status === 'Out for Delivery' || status === 'Delivered' ? 'completed' : ''}" style="display: flex; gap: 15px; margin-bottom: 20px;">
                    <div style="width: 30px; height: 30px; background: ${status === 'Out for Delivery' || status === 'Delivered' ? 'var(--primary)' : 'var(--gray-300)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-person-biking" style="color: ${status === 'Out for Delivery' || status === 'Delivered' ? 'var(--dark)' : 'var(--gray-500)'}; font-size: 14px;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 16px; margin-bottom: 5px;">Out for Delivery</h4>
                        <p style="color: var(--gray-600); font-size: 14px;">${status === 'Out for Delivery' || status === 'Delivered' ? 'Today' : 'Pending'}</p>
                    </div>
                </div>
                
                <div class="timeline-step ${status === 'Delivered' ? 'completed' : ''}" style="display: flex; gap: 15px;">
                    <div style="width: 30px; height: 30px; background: ${status === 'Delivered' ? 'var(--primary)' : 'var(--gray-300)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-home" style="color: ${status === 'Delivered' ? 'var(--dark)' : 'var(--gray-500)'}; font-size: 14px;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 16px; margin-bottom: 5px;">Delivered</h4>
                        <p style="color: var(--gray-600); font-size: 14px;">${status === 'Delivered' ? 'Today' : 'Pending'}</p>
                    </div>
                </div>
            </div>
            
            <div class="tracking-info" style="background: var(--gray-100); padding: 20px; border-radius: 12px;">
                <p style="margin-bottom: 10px;"><strong>Current Status:</strong> ${status}</p>
                <p style="margin-bottom: 10px;"><strong>Courier Partner:</strong> Delhivery</p>
                <p><strong>Estimated Delivery:</strong> Today by 8 PM</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ===== 3. OVERVIEW CARDS INTERACTIONS =====
function initOverviewCards() {
    const cards = document.querySelectorAll('.overview-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showNotification(`Learn more about ${title}`, 'info');
        });
    });
}

// ===== 4. METHOD CARDS INTERACTIONS =====
function initMethodCards() {
    const cards = document.querySelectorAll('.method-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.method-icon i');
            icon.style.transform = 'scale(1.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.method-icon i');
            icon.style.transform = 'scale(1)';
        });
    });
}

// ===== 5. PARTNER LOGOS INTERACTIONS =====
function initPartnerLogos() {
    const partners = document.querySelectorAll('.partner-card');
    
    partners.forEach(partner => {
        partner.addEventListener('click', function() {
            const img = this.querySelector('img');
            const partnerName = img.alt || 'Shipping partner';
            
            showNotification(`Learn more about ${partnerName}`, 'info');
        });
    });
}

// ===== 6. TIMELINE TABLE HOVER =====
function initTimelineHover() {
    const rows = document.querySelectorAll('.timeline-table tbody tr');
    
    rows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            const cells = this.querySelectorAll('td');
            cells.forEach(cell => {
                cell.style.backgroundColor = 'rgba(197, 165, 114, 0.05)';
            });
        });
        
        row.addEventListener('mouseleave', function() {
            const cells = this.querySelectorAll('td');
            cells.forEach(cell => {
                cell.style.backgroundColor = '';
            });
        });
    });
}

// ===== 7. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.shipping-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'shipping-notification';
    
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

// ===== 8. ADD ANIMATION STYLES =====
(function addShippingStyles() {
    if (!document.getElementById('shipping-styles')) {
        const style = document.createElement('style');
        style.id = 'shipping-styles';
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
            
            .shipping-notification {
                transition: all 0.3s ease;
            }
            
            .shipping-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .tracking-modal-content {
                animation: slideInUp 0.3s ease;
            }
            
            @keyframes slideInUp {
                from {
                    transform: translateY(50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
})();

// ===== 9. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.overview-card, .method-card, .zone-card, .tracking-card, .partner-card');
    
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

// ===== 10. EXPORT FUNCTIONS =====
window.shippingFunctions = {
    showNotification: showNotification,
    trackOrder: initTrackingDemo
};