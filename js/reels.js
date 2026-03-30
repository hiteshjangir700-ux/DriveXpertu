// ===== REELS PAGE SPECIFIC JAVASCRIPT =====
// This file works with your existing script.js

document.addEventListener('DOMContentLoaded', function() {
    initReelsVideo();
    initReelsInteractions();
    initStories();
    initLoadMore();
});

// ===== REELS VIDEO FUNCTIONALITY =====
function initReelsVideo() {
    const reels = document.querySelectorAll('.reel-card');
    const videoContainers = document.querySelectorAll('.reel-video-container');
    
    // Play/Pause on hover
    reels.forEach(reel => {
        const video = reel.querySelector('.reel-video');
        const playPauseBtn = reel.querySelector('.reel-play-pause');
        const soundBtn = reel.querySelector('.reel-sound');
        
        // Play/Pause button
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (video.paused) {
                    video.play();
                    this.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    video.pause();
                    this.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }
        
        // Sound toggle
        if (soundBtn) {
            soundBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                video.muted = !video.muted;
                this.innerHTML = video.muted ? 
                    '<i class="fas fa-volume-mute"></i>' : 
                    '<i class="fas fa-volume-up"></i>';
            });
        }
        
        // Play on hover
        reel.addEventListener('mouseenter', function() {
            video.play();
            if (playPauseBtn) {
                playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            }
        });
        
        reel.addEventListener('mouseleave', function() {
            video.pause();
            video.currentTime = 0;
            if (playPauseBtn) {
                playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
    });
    
    // Intersection Observer for auto play/pause
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target.querySelector('.reel-video');
            const playPauseBtn = entry.target.querySelector('.reel-play-pause');
            
            if (entry.isIntersecting) {
                video.play();
                if (playPauseBtn) {
                    playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                }
            } else {
                video.pause();
                video.currentTime = 0;
                if (playPauseBtn) {
                    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
            }
        });
    }, { threshold: 0.5 });
    
    videoContainers.forEach(container => {
        observer.observe(container);
    });
}

// ===== REELS INTERACTIONS =====
function initReelsInteractions() {
    // Like button
    const likeBtns = document.querySelectorAll('.reel-like-btn');
    likeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const countSpan = this.querySelector('span');
            let count = parseInt(countSpan.textContent.replace('k', ''));
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('liked');
                
                // Increase count
                count++;
                if (count >= 1000) {
                    countSpan.textContent = (count / 1000).toFixed(1) + 'k';
                } else {
                    countSpan.textContent = count;
                }
                
                showNotification('Added to likes!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('liked');
                
                // Decrease count
                count--;
                if (count >= 1000) {
                    countSpan.textContent = (count / 1000).toFixed(1) + 'k';
                } else {
                    countSpan.textContent = count;
                }
            }
        });
    });
    
    // Save button
    const saveBtns = document.querySelectorAll('.reel-save-btn');
    saveBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('saved');
                showNotification('Saved to collection!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('saved');
            }
        });
    });
    
    // Share button
    const shareBtns = document.querySelectorAll('.reel-share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Simulate share functionality
            showNotification('Link copied to clipboard!', 'info');
        });
    });
    
    // Comment button
    const commentBtns = document.querySelectorAll('.reel-comment-btn');
    commentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Comments feature coming soon!', 'info');
        });
    });
    
    // Follow button
    const followBtns = document.querySelectorAll('.reel-follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.textContent === 'Follow') {
                this.textContent = 'Following';
                this.style.background = 'var(--success)';
                showNotification('Now following DriveXpert!', 'success');
            } else {
                this.textContent = 'Follow';
                this.style.background = 'var(--primary)';
            }
        });
    });
    
    // Product tag click
    const productTags = document.querySelectorAll('.reel-product-tag');
    productTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const productName = this.querySelector('h5').textContent;
            showNotification(`Viewing ${productName}`, 'info');
            
            // Trigger quick view (you can implement modal here)
            const quickViewBtn = document.querySelector('.quick-view-btn');
            if (quickViewBtn) {
                quickViewBtn.click();
            }
        });
    });
    
    // Add to cart from reels
    const addCartBtns = document.querySelectorAll('.reel-add-cart-btn');
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productTag = this.closest('.reel-product-tag');
            const productName = productTag.querySelector('h5').textContent;
            const productPrice = productTag.querySelector('p').textContent;
            const productImage = productTag.querySelector('img').src;
            
            // Create product object
            const product = {
                id: Date.now(),
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            };
            
            // Add to cart using main cart function
            if (typeof addToCart === 'function') {
                addToCart(product);
            }
            
            // Button animation
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = 'var(--success)';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-cart"></i>';
                this.style.background = 'var(--primary)';
            }, 2000);
            
            showNotification(`${productName} added to cart!`, 'success');
        });
    });
}

// ===== STORIES FUNCTIONALITY =====
function initStories() {
    const storyItems = document.querySelectorAll('.story-item');
    
    storyItems.forEach((story, index) => {
        story.addEventListener('click', function() {
            // Remove active from all
            storyItems.forEach(s => s.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            
            // Filter reels by category (simulated)
            const categoryName = this.querySelector('.story-name').textContent;
            
            if (categoryName !== 'New') {
                showNotification(`Showing ${categoryName} reels`, 'info');
                
                // Simulate filtering (in real implementation, you'd filter the reels)
                const reels = document.querySelectorAll('.reel-card');
                reels.forEach((reel, i) => {
                    if (i < 3) {
                        reel.style.display = 'block';
                    } else {
                        reel.style.display = 'none';
                    }
                });
            } else {
                // Show all reels
                const reels = document.querySelectorAll('.reel-card');
                reels.forEach(reel => {
                    reel.style.display = 'block';
                });
            }
        });
    });
}

// ===== LOAD MORE REELS =====
function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreReels');
    const reelsGrid = document.querySelector('.reels-grid');
    
    // Sample more reels data (you would typically fetch from server)
    const moreReels = [
        {
            video: '/video/staring video.mp4',
            productImg: '/images/staring weels.jpeg',
            productName: 'Carbon Fiber Steering',
            price: '₹24,999',
            original: '₹34,999',
            discount: '-29%',
            likes: '1.5k',
            comments: '98'
        },
        {
            video: '/video/seat cover.mp4',
            productImg: '/images/seat cover 2.jpeg',
            productName: 'Leather Seat Covers',
            price: '₹18,499',
            original: '₹22,999',
            discount: '-20%',
            likes: '2.1k',
            comments: '167'
        }
    ];
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more reels
            this.innerHTML = 'Loading... <i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                // Add more reels (simplified - in production, clone existing reels)
                const existingReels = document.querySelectorAll('.reel-card');
                const reelsToAdd = Math.min(2, moreReels.length);
                
                for (let i = 0; i < reelsToAdd; i++) {
                    const firstReel = existingReels[0];
                    const newReel = firstReel.cloneNode(true);
                    
                    // Update content (simplified)
                    const video = newReel.querySelector('.reel-video source');
                    const productImg = newReel.querySelector('.reel-product-tag img');
                    const productName = newReel.querySelector('.reel-product-tag h5');
                    const priceSpan = newReel.querySelector('.reel-product-tag p');
                    
                    if (video) video.src = moreReels[i].video;
                    if (productImg) productImg.src = moreReels[i].productImg;
                    if (productName) productName.textContent = moreReels[i].productName;
                    if (priceSpan) {
                        priceSpan.innerHTML = `${moreReels[i].price} <span>${moreReels[i].original}</span> <span class="discount">${moreReels[i].discount}</span>`;
                    }
                    
                    // Update like count
                    const likeSpan = newReel.querySelector('.reel-like-btn span');
                    if (likeSpan) likeSpan.textContent = moreReels[i].likes;
                    
                    // Update comment count
                    const commentSpan = newReel.querySelector('.reel-comment-btn span');
                    if (commentSpan) commentSpan.textContent = moreReels[i].comments;
                    
                    reelsGrid.appendChild(newReel);
                }
                
                // Reinitialize video functionality for new reels
                initReelsVideo();
                initReelsInteractions();
                
                // Reset button
                loadMoreBtn.innerHTML = 'Load More Reels <i class="fas fa-chevron-down"></i>';
                
                showNotification('More reels loaded!', 'success');
            }, 1500);
        });
    }
}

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
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : 'var(--info)'};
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