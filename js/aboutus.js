// ===== ABOUT US PAGE SPECIFIC JAVASCRIPT =====
// Complete working JavaScript for About Us page

document.addEventListener('DOMContentLoaded', function() {
    console.log('About page loaded');
    initStatsCounter();
    initTimeline();
    initTeamCards();
    initValueCards();
    initPartnerLogos();
    initStoryAnimation();
});

// ===== 1. STATS COUNTER ANIMATION =====
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statNumbers.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                
                animateCounter(target, targetValue);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50; // Divide into 50 steps
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            element.textContent = target.toLocaleString('en-IN');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('en-IN');
        }
    }, stepTime);
}

// ===== 2. TIMELINE INTERACTION =====
function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = item.classList.contains('odd') ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'all 0.5s ease';
        observer.observe(item);
    });
    
    // Click on timeline item
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            const year = this.querySelector('.timeline-date').textContent;
            const title = this.querySelector('h3').textContent;
            
            showNotification(`${year}: ${title}`, 'info');
        });
    });
}

// ===== 3. TEAM CARDS INTERACTIONS =====
function initTeamCards() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const image = this.querySelector('.member-image img');
            image.style.transform = 'scale(1.1)';
            image.style.transition = 'transform 0.5s';
        });
        
        member.addEventListener('mouseleave', function() {
            const image = this.querySelector('.member-image img');
            image.style.transform = 'scale(1)';
        });
        
        // Social links click
        const socialLinks = member.querySelectorAll('.member-social a');
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const platform = this.querySelector('i').classList.contains('fa-linkedin-in') ? 'LinkedIn' :
                                this.querySelector('i').classList.contains('fa-twitter') ? 'Twitter' : 'Instagram';
                
                const memberName = member.querySelector('h3').textContent;
                
                showNotification(`Opening ${memberName}'s ${platform} profile`, 'info');
                
                // In production, open actual profile link
                setTimeout(() => {
                    window.open('#', '_blank');
                }, 500);
            });
        });
        
        // Click on member card
        member.addEventListener('click', function(e) {
            if (e.target.closest('a')) return;
            
            const name = this.querySelector('h3').textContent;
            const position = this.querySelector('.member-position').textContent;
            
            showNotification(`${name} - ${position}`, 'info');
        });
    });
}

// ===== 4. VALUE CARDS INTERACTIONS =====
function initValueCards() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach(card => {
        card.addEventListener('click', function() {
            const value = this.querySelector('h3').textContent;
            
            showNotification(`Learn more about our value: ${value}`, 'info');
            
            // Add pulse animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// ===== 5. PARTNER LOGOS INTERACTIONS =====
function initPartnerLogos() {
    const partnerLogos = document.querySelectorAll('.partner-logo');
    
    partnerLogos.forEach(logo => {
        logo.addEventListener('click', function() {
            const img = this.querySelector('img');
            const brandName = img.alt || 'Brand';
            
            showNotification(`Viewing ${brandName} products`, 'success');
            
            // Simulate redirect to brand page
            setTimeout(() => {
                window.location.href = `products.html?brand=${brandName.toLowerCase()}`;
            }, 1000);
        });
    });
}

// ===== 6. STORY SECTION ANIMATION =====
function initStoryAnimation() {
    const storyContent = document.querySelector('.story-content');
    const storyImage = document.querySelector('.story-image');
    
    if (storyContent && storyImage) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    storyContent.style.animation = 'slideInLeft 1s ease';
                    storyImage.style.animation = 'slideInRight 1s ease';
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(document.querySelector('.our-story'));
    }
}

// ===== 7. REASON CARDS INTERACTIONS =====
function initReasonCards() {
    const reasonCards = document.querySelectorAll('.reason-card');
    
    reasonCards.forEach(card => {
        card.addEventListener('click', function() {
            const reason = this.querySelector('h3').textContent;
            
            showNotification(`${reason} - We deliver on this promise!`, 'success');
        });
    });
}

// Call reason cards init
setTimeout(initReasonCards, 500);

// ===== 8. CTA BUTTON INTERACTION =====
function initCTA() {
    const ctaBtn = document.querySelector('.about-cta .btn-primary');
    
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('Redirecting to products page...', 'info');
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 1000);
        });
    }
}

// Call CTA init
setTimeout(initCTA, 500);

// ===== 9. NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.about-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'about-notification';
    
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
(function addAboutStyles() {
    if (!document.getElementById('about-styles')) {
        const style = document.createElement('style');
        style.id = 'about-styles';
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
            
            @keyframes slideInLeft {
                from {
                    transform: translateX(-50px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            .about-notification {
                transition: all 0.3s ease;
            }
            
            .about-notification:hover {
                transform: translateX(-5px);
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            
            .team-member, .value-card, .reason-card {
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
    const elements = document.querySelectorAll('.value-card, .team-member, .reason-card, .partner-logo, .timeline-item');
    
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
window.aboutFunctions = {
    showNotification: showNotification,
    animateCounter: animateCounter
};