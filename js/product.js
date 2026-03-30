// ===== PRODUCTS PAGE SPECIFIC JAVASCRIPT =====
// This file works with your existing script.js

document.addEventListener('DOMContentLoaded', function() {
    initProductsFilters();
    initSearch();
    initPriceRange();
    initSorting();
    initViewToggle();
    initPagination();
    initQuickView();
});

// ===== PRODUCTS FILTERS =====
function initProductsFilters() {
    const categoryLinks = document.querySelectorAll('.category-list a');
    const ratingCheckboxes = document.querySelectorAll('.rating-list input');
    const availabilityCheckboxes = document.querySelectorAll('.availability-list input');
    const applyFiltersBtn = document.getElementById('applyFilters');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const products = document.querySelectorAll('.product-card');
    
    // Category filter
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            categoryLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            applyFilters();
        });
    });
    
    // Apply filters button
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            applyFilters();
        });
    }
    
    // Clear filters button
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Reset category
            categoryLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('[data-category="all"]').classList.add('active');
            
            // Reset checkboxes
            ratingCheckboxes.forEach(cb => cb.checked = false);
            availabilityCheckboxes.forEach(cb => cb.checked = true);
            
            // Reset price range
            document.getElementById('priceMin').value = 0;
            document.getElementById('priceMax').value = 100000;
            document.getElementById('minPrice').textContent = '0';
            document.getElementById('maxPrice').textContent = '100000';
            
            applyFilters();
        });
    }
    
    function applyFilters() {
        const selectedCategory = document.querySelector('.category-list a.active')?.dataset.category || 'all';
        const minPrice = parseInt(document.getElementById('priceMin').value) || 0;
        const maxPrice = parseInt(document.getElementById('priceMax').value) || 100000;
        
        // Get selected ratings
        const selectedRatings = Array.from(ratingCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => parseFloat(cb.value));
        
        // Get selected availability
        const selectedAvailability = Array.from(availabilityCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        let visibleCount = 0;
        
        products.forEach(product => {
            const productCategory = product.dataset.category;
            const productPrice = parseInt(product.dataset.price);
            const productRating = parseFloat(product.dataset.rating);
            const productStock = product.dataset.stock;
            
            let showProduct = true;
            
            // Category filter
            if (selectedCategory !== 'all' && productCategory !== selectedCategory) {
                showProduct = false;
            }
            
            // Price filter
            if (productPrice < minPrice || productPrice > maxPrice) {
                showProduct = false;
            }
            
            // Rating filter
            if (selectedRatings.length > 0) {
                const meetsRating = selectedRatings.some(rating => productRating >= rating);
                if (!meetsRating) {
                    showProduct = false;
                }
            }
            
            // Availability filter
            if (selectedAvailability.length > 0 && !selectedAvailability.includes(productStock)) {
                showProduct = false;
            }
            
            if (showProduct) {
                product.style.display = 'block';
                visibleCount++;
            } else {
                product.style.display = 'none';
            }
        });
        
        // Update results count
        updateResultsCount(visibleCount);
        
        // Show no results message
        showNoResultsMessage(visibleCount);
    }
}

// ===== SEARCH FUNCTIONALITY =====
function initSearch() {
    const searchInput = document.getElementById('productSearch');
    const searchBtn = document.getElementById('searchBtn');
    const products = document.querySelectorAll('.product-card');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;
        
        products.forEach(product => {
            const productName = product.querySelector('h3').textContent.toLowerCase();
            
            if (productName.includes(searchTerm) || searchTerm === '') {
                product.style.display = 'block';
                visibleCount++;
            } else {
                product.style.display = 'none';
            }
        });
        
        updateResultsCount(visibleCount);
        showNoResultsMessage(visibleCount);
    }
    
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    searchBtn.addEventListener('click', performSearch);
}

// ===== PRICE RANGE =====
function initPriceRange() {
    const minRange = document.getElementById('priceMin');
    const maxRange = document.getElementById('priceMax');
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    
    function updatePriceValues() {
        minPrice.textContent = minRange.value;
        maxPrice.textContent = maxRange.value;
    }
    
    minRange.addEventListener('input', function() {
        if (parseInt(this.value) > parseInt(maxRange.value)) {
            this.value = maxRange.value;
        }
        updatePriceValues();
    });
    
    maxRange.addEventListener('input', function() {
        if (parseInt(this.value) < parseInt(minRange.value)) {
            this.value = minRange.value;
        }
        updatePriceValues();
    });
}

// ===== SORTING =====
function initSorting() {
    const sortSelect = document.getElementById('sortBy');
    const productsGrid = document.getElementById('productsContainer');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    sortSelect.addEventListener('change', function() {
        const sortBy = this.value;
        let sortedProducts = [...products].filter(p => p.style.display !== 'none');
        
        switch(sortBy) {
            case 'price-low':
                sortedProducts.sort((a, b) => parseInt(a.dataset.price) - parseInt(b.dataset.price));
                break;
            case 'price-high':
                sortedProducts.sort((a, b) => parseInt(b.dataset.price) - parseInt(a.dataset.price));
                break;
            case 'rating':
                sortedProducts.sort((a, b) => parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating));
                break;
            default:
                return;
        }
        
        // Reorder DOM
        const allProducts = Array.from(products);
        allProducts.forEach(p => productsGrid.removeChild(p));
        
        sortedProducts.forEach(p => productsGrid.appendChild(p));
        
        // Add back hidden products at the end
        const hiddenProducts = allProducts.filter(p => p.style.display === 'none');
        hiddenProducts.forEach(p => productsGrid.appendChild(p));
    });
}

// ===== VIEW TOGGLE =====
function initViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const productsGrid = document.getElementById('productsContainer');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.dataset.view;
            if (view === 'list') {
                productsGrid.classList.add('list-view');
            } else {
                productsGrid.classList.remove('list-view');
            }
        });
    });
}

// ===== PAGINATION =====
function initPagination() {
    const pageBtns = document.querySelectorAll('.page-btn:not(.prev):not(.next)');
    const prevBtn = document.querySelector('.page-btn.prev');
    const nextBtn = document.querySelector('.page-btn.next');
    const productsPerPage = 6;
    const products = document.querySelectorAll('.product-card');
    let currentPage = 1;
    
    function showPage(page) {
        const start = (page - 1) * productsPerPage;
        const end = start + productsPerPage;
        let visibleIndex = 0;
        
        products.forEach(product => {
            if (product.style.display !== 'none') {
                if (visibleIndex >= start && visibleIndex < end) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
                visibleIndex++;
            }
        });
        
        // Update active page
        pageBtns.forEach((btn, index) => {
            btn.classList.toggle('active', index + 1 === page);
        });
        
        // Update prev/next buttons
        if (prevBtn) prevBtn.disabled = page === 1;
        if (nextBtn) nextBtn.disabled = page === pageBtns.length;
        
        // Update results count
        const visibleCount = Array.from(products).filter(p => p.style.display !== 'none').length;
        document.getElementById('startCount').textContent = Math.min(start + 1, visibleCount);
        document.getElementById('endCount').textContent = Math.min(end, visibleCount);
    }
    
    pageBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            currentPage = index + 1;
            showPage(currentPage);
        });
    });
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                showPage(currentPage);
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentPage < pageBtns.length) {
                currentPage++;
                showPage(currentPage);
            }
        });
    }
}

// ===== QUICK VIEW =====
function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const modal = document.getElementById('quickViewModal');
    const closeBtn = document.querySelector('.close-modal');
    const modalBody = document.querySelector('.modal-body');
    
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            showQuickViewModal(productCard, modal, modalBody);
        });
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showQuickViewModal(productCard, modal, modalBody) {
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
                    Premium quality car accessory crafted for performance and style. 
                    Easy installation with 2.5 year warranty.
                </p>
                <div class="quick-view-features">
                    <h4>Features:</h4>
                    <ul>
                        <li><i class="fas fa-check"></i> Premium Quality</li>
                        <li><i class="fas fa-check"></i> 2.5 Year Warranty</li>
                        <li><i class="fas fa-check"></i> Easy Installation</li>
                        <li><i class="fas fa-check"></i> Free Shipping</li>
                    </ul>
                </div>
                <div class="quick-view-actions">
                    <button class="btn-primary quick-add-to-cart">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Add to cart from quick view
    const quickAddBtn = modalBody.querySelector('.quick-add-to-cart');
    quickAddBtn.addEventListener('click', function() {
        // Trigger add to cart from main script
        const addToCartBtn = productCard.querySelector('.add-to-cart-btn');
        if (!addToCartBtn.disabled) {
            addToCartBtn.click();
        }
        modal.style.display = 'none';
    });
}

// ===== UTILITY FUNCTIONS =====
function updateResultsCount(visibleCount) {
    const startSpan = document.getElementById('startCount');
    const endSpan = document.getElementById('endCount');
    const totalSpan = document.getElementById('totalCount');
    
    if (startSpan && endSpan && totalSpan) {
        startSpan.textContent = visibleCount > 0 ? '1' : '0';
        endSpan.textContent = visibleCount;
        totalSpan.textContent = document.querySelectorAll('.product-card').length;
    }
}

function showNoResultsMessage(visibleCount) {
    const container = document.getElementById('productsContainer');
    let noResultsMsg = document.querySelector('.no-results');
    
    if (visibleCount === 0) {
        if (!noResultsMsg) {
            const msg = document.createElement('div');
            msg.className = 'no-results';
            msg.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No Products Found</h3>
                <p>Try adjusting your filters or search criteria</p>
            `;
            container.appendChild(msg);
        }
    } else if (noResultsMsg) {
        noResultsMsg.remove();
    }
}