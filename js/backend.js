// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initCursor();
    initNavigation();
    initProducts();
    initReels();
    initCart();
    initModals();
    initAnimations();
    initFilters();
    initBackToTop();
});

// ===== PRELOADER =====
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    setTimeout(() => {
        preloader.classList.add('fade-out');
    }, 2000);
}

// ===== CUSTOM CURSOR =====
function initCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const trailer = document.querySelector('.custom-cursor-trailer');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        trailer.style.left = e.clientX + 'px';
        trailer.style.top = e.clientY + 'px';
    });
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .product-card, .category-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            trailer.style.transform = 'scale(1.5)';
            trailer.style.borderColor = 'var(--primary)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            trailer.style.transform = 'scale(1)';
            trailer.style.borderColor = 'var(--primary)';
        });
    });
}

// ===== NAVIGATION =====
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active link highlighting
    function setActiveLink() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveLink);
}

// ===== PRODUCTS =====
function initProducts() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    
    // Add to cart
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = btn.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            
            // Get product details
            const product = {
                id: Date.now(),
                name: productName,
                price: productCard.querySelector('.current').textContent,
                image: productCard.querySelector('img').src,
                quantity: 1
            };
            
            addToCart(product);
            showNotification(`${productName} added to cart!`, 'success');
            
            // Button animation
            btn.innerHTML = 'Added! <i class="fas fa-check"></i>';
            setTimeout(() => {
                btn.innerHTML = 'Add to Cart <i class="fas fa-shopping-cart"></i>';
            }, 2000);
        });
    });
    
    // Quick view
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = btn.closest('.product-card');
            showQuickView(productCard);
        });
    });
    
    // Wishlist
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            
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
        });
    });
}

// ===== REELS SECTION =====
function initReels() {
    const reelsSlider = new Swiper('.reels-slider', {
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
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
    
    // Video play/pause on hover
    const reels = document.querySelectorAll('.reel-card');
    
    reels.forEach(reel => {
        const video = reel.querySelector('.reel-video');
        const playBtn = reel.querySelector('.reel-play');
        
        reel.addEventListener('mouseenter', () => {
            video.play();
        });
        
        reel.addEventListener('mouseleave', () => {
            video.pause();
        });
        
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    video.pause();
                    playBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }
    });
    
    // Add to cart from reels
    const reelAddToCart = document.querySelectorAll('.reel-add-to-cart');
    
    reelAddToCart.forEach(btn => {
        btn.addEventListener('click', () => {
            const reelCard = btn.closest('.reel-card');
            const productName = reelCard.querySelector('h4').textContent;
            const productPrice = reelCard.querySelector('p').textContent;
            
            const product = {
                id: Date.now(),
                name: productName,
                price: productPrice,
                image: reelCard.querySelector('video').poster || 'https://images.unsplash.com/photo-1588953936179-d2a4734c5490?w=600',
                quantity: 1
            };
            
            addToCart(product);
            showNotification(`${productName} added to cart!`, 'success');
        });
    });
}

// ===== CART FUNCTIONALITY =====
let cart = [];

function initCart() {
    const cartBtn = document.querySelector('.cart-btn');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const closeCart = document.querySelector('.close-cart');
    const cartItems = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const totalAmount = document.querySelector('.total-amount');
    
    // Open cart
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('open');
    });
    
    // Close cart
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            cartSidebar.classList.remove('open');
        }
    });
}

function addToCart(product) {
    const existingItem = cart.find(item => item.name === product.name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(product);
    }
    
    updateCart();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCart();
}

function updateQuantity(productName, newQuantity) {
    const item = cart.find(item => item.name === productName);
    
    if (item) {
        item.quantity = newQuantity;
        if (item.quantity <= 0) {
            removeFromCart(productName);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const cartItems = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const totalAmount = document.querySelector('.total-amount');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        let html = '';
        let total = 0;
        
        cart.forEach(item => {
            const price = parseInt(item.price.replace('₹', '').replace(',', ''));
            total += price * item.quantity;
            
            html += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">${item.price}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-name="${item.name}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" data-name="${item.name}">+</button>
                        </div>
                    </div>
                    <button class="remove-item" data-name="${item.name}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        
        cartItems.innerHTML = html;
        totalAmount.textContent = `₹${total.toLocaleString('en-IN')}`;
        
        // Add event listeners
        document.querySelectorAll('.minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const item = cart.find(i => i.name === name);
                updateQuantity(name, item.quantity - 1);
            });
        });
        
        document.querySelectorAll('.plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const item = cart.find(i => i.name === name);
                updateQuantity(name, item.quantity + 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                removeFromCart(name);
                showNotification(`${name} removed from cart`, 'info');
            });
        });
    }
}

// ===== QUICK VIEW MODAL =====
function showQuickView(productCard) {
    const modal = document.getElementById('quickViewModal');
    const modalBody = document.querySelector('.modal-body');
    
    const productName = productCard.querySelector('h3').textContent;
    const productPrice = productCard.querySelector('.current').textContent;
    const productOriginal = productCard.querySelector('.original')?.textContent || '';
    const productImage = productCard.querySelector('img').src;
    const productRating = productCard.querySelector('.product-rating').innerHTML;
    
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
                    Experience unparalleled quality with this premium car accessory. 
                    Crafted with precision and designed for performance.
                </p>
                <div class="quick-view-features">
                    <h4>Features:</h4>
                    <ul>
                        <li><i class="fas fa-check"></i> Premium Quality</li>
                        <li><i class="fas fa-check"></i> 2 Year Warranty</li>
                        <li><i class="fas fa-check"></i> Easy Installation</li>
                        <li><i class="fas fa-check"></i> Free Shipping</li>
                    </ul>
                </div>
                <div class="quick-view-actions">
                    <button class="btn-primary quick-add-to-cart">Add to Cart</button>
                    <button class="btn-outline quick-buy-now">Buy Now</button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Add to cart from quick view
    const quickAddBtn = modalBody.querySelector('.quick-add-to-cart');
    quickAddBtn.addEventListener('click', () => {
        const product = {
            id: Date.now(),
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        };
        
        addToCart(product);
        showNotification(`${productName} added to cart!`, 'success');
        modal.style.display = 'none';
    });
}

// ===== MODALS =====
function initModals() {
    const modal = document.getElementById('quickViewModal');
    const closeBtn = document.querySelector('.close-modal');
    
    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close on click outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ===== FILTERS =====
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            // Filter products
            products.forEach(product => {
                if (filter === 'all' || product.dataset.category === filter) {
                    product.style.display = 'block';
                    setTimeout(() => {
                        product.style.opacity = '1';
                        product.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    product.style.opacity = '0';
                    product.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        product.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== ANIMATIONS =====
function initAnimations() {
    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate sections on scroll
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1
        });
    });
    
    // Animate product cards
    gsap.utils.toArray('.product-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1
        });
    });
    
    // Animate category cards
    gsap.utils.toArray('.category-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.9,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1
        });
    });
    
    // Animate feature cards
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1
        });
    });
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Style notification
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

// Add CSS for notifications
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
    
    .empty-cart {
        text-align: center;
        color: var(--gray-600);
        padding: 50px 0;
    }
    
    .cart-item {
        display: flex;
        gap: 15px;
        margin-bottom: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--gray-300);
        position: relative;
    }
    
    .cart-item img {
        width: 80px;
        height: 80px;
        object-fit: cover;
        border-radius: 10px;
    }
    
    .cart-item-details {
        flex: 1;
    }
    
    .cart-item-details h4 {
        font-size: 14px;
        margin-bottom: 5px;
    }
    
    .cart-item-price {
        color: var(--primary);
        font-weight: 600;
        margin-bottom: 10px;
    }
    
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .quantity-btn {
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 1px solid var(--gray-300);
        background: none;
        cursor: pointer;
        transition: var(--transition);
    }
    
    .quantity-btn:hover {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
    }
    
    .remove-item {
        background: none;
        border: none;
        color: var(--gray-600);
        cursor: pointer;
        transition: var(--transition);
    }
    
    .remove-item:hover {
        color: var(--danger);
        transform: scale(1.1);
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
    }
    
    .quick-view-rating {
        margin-bottom: 15px;
        color: #FFD700;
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
    
    .quick-view-description {
        color: var(--gray-700);
        line-height: 1.8;
        margin-bottom: 20px;
    }
    
    .quick-view-features {
        margin-bottom: 30px;
    }
    
    .quick-view-features h4 {
        margin-bottom: 10px;
    }
    
    .quick-view-features ul {
        list-style: none;
    }
    
    .quick-view-features li {
        margin-bottom: 5px;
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