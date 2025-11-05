// Main application logic
let searchTimeout;

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsContainer = document.getElementById('resultsContainer');
const priceModal = document.getElementById('priceModal');
const closeModal = document.getElementById('closeModal');
const modalProductName = document.getElementById('modalProductName');

// Initialize price history in localStorage if needed
function initializePriceHistory() {
    if (!localStorage.getItem('priceHistory')) {
        localStorage.setItem('priceHistory', JSON.stringify({}));
    }
}

// Format price with currency symbol
function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

// Calculate price difference percentage
function calculatePriceDiff(currentPrice, lowestPrice) {
    if (currentPrice === lowestPrice) return 0;
    const diff = ((currentPrice - lowestPrice) / lowestPrice) * 100;
    return diff.toFixed(1);
}

// Find lowest price across all sites
function findLowestPrice(prices) {
    const priceValues = Object.values(prices).map(p => p.price);
    return Math.min(...priceValues);
}

// Save price to history
function savePriceToHistory(productId, prices) {
    const priceHistory = JSON.parse(localStorage.getItem('priceHistory') || '{}');
    const today = new Date().toISOString().split('T')[0];
    
    if (!priceHistory[productId]) {
        priceHistory[productId] = [];
    }
    
    // Check if price for today already exists
    const todayIndex = priceHistory[productId].findIndex(entry => entry.date === today);
    
    const priceEntry = {
        date: today,
        flipkart: prices.flipkart.price,
        amazon: prices.amazon.price,
        walmart: prices.walmart.price,
        ebay: prices.ebay.price
    };
    
    if (todayIndex >= 0) {
        priceHistory[productId][todayIndex] = priceEntry;
    } else {
        priceHistory[productId].push(priceEntry);
    }
    
    // Keep only last 30 days
    if (priceHistory[productId].length > 30) {
        priceHistory[productId] = priceHistory[productId].slice(-30);
    }
    
    localStorage.setItem('priceHistory', JSON.stringify(priceHistory));
}

// Get price history for a product
function getPriceHistory(productId) {
    const priceHistory = JSON.parse(localStorage.getItem('priceHistory') || '{}');
    return priceHistory[productId] || [];
}

// Search products
function searchProducts(query) {
    if (!query || query.trim() === '') {
        displayEmptyState();
        return;
    }
    
    const searchTerm = query.toLowerCase().trim();
    const filteredProducts = productsDatabase.filter(product => {
        const nameMatch = product.name.toLowerCase().includes(searchTerm);
        const descMatch = product.description.toLowerCase().includes(searchTerm);
        const categoryMatch = product.category.toLowerCase().includes(searchTerm);
        return nameMatch || descMatch || categoryMatch;
    });
    
    if (filteredProducts.length === 0) {
        displayNoResults();
    } else {
        displayProducts(filteredProducts);
    }
}

// Display empty state
function displayEmptyState() {
    resultsContainer.innerHTML = `
        <div class="empty-state">
            <p>🔍 Search for products to compare prices</p>
        </div>
    `;
}

// Display no results
function displayNoResults() {
    resultsContainer.innerHTML = `
        <div class="empty-state">
            <p>❌ No products found. Try a different search term.</p>
        </div>
    `;
}

// Display products
function displayProducts(products) {
    resultsContainer.innerHTML = '';
    
    const productsGrid = document.createElement('div');
    productsGrid.className = 'products-grid';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
        
        // Save current price to history
        savePriceToHistory(product.id, product.prices);
    });
    
    resultsContainer.appendChild(productsGrid);
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const lowestPrice = findLowestPrice(product.prices);
    const sites = ['flipkart', 'amazon', 'walmart', 'ebay'];
    
    let pricesHTML = '';
    sites.forEach(site => {
        const priceData = product.prices[site];
        const isLowest = priceData.price === lowestPrice;
        const priceDiff = calculatePriceDiff(priceData.price, lowestPrice);
        
        pricesHTML += `
            <div class="price-item ${site} ${isLowest ? 'lowest' : ''}">
                <div class="price-label">
                    <span class="site-name">${site.charAt(0).toUpperCase() + site.slice(1)}</span>
                    ${priceDiff > 0 ? `<span class="price-diff">+${priceDiff}%</span>` : ''}
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span class="price-value">${formatPrice(priceData.price)}</span>
                    <a href="${priceData.link}" target="_blank" rel="noopener noreferrer" class="view-link ${site}">
                        <span>View</span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                </div>
            </div>
        `;
    });
    
    card.innerHTML = `
        <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=Product+Image'">
            ${product.prices.flipkart.price === lowestPrice || product.prices.amazon.price === lowestPrice || product.prices.walmart.price === lowestPrice || product.prices.ebay.price === lowestPrice ? '<span class="best-price-badge">Best Price</span>' : ''}
        </div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="prices-section">
            ${pricesHTML}
        </div>
        <button class="price-history-btn" onclick="showPriceHistory('${product.id}', '${product.name.replace(/'/g, "\\'")}')">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 2V8L12 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/>
            </svg>
            View Price History
        </button>
    `;
    
    return card;
}

// Show price history modal
function showPriceHistory(productId, productName) {
    modalProductName.textContent = `${productName} - Price History`;
    priceModal.classList.add('show');
    
    // Initialize chart (this will be called from chart.js)
    if (typeof initializeChart === 'function') {
        initializeChart(productId);
    }
}

// Close modal
function closePriceModal() {
    priceModal.classList.remove('show');
    if (typeof destroyChart === 'function') {
        destroyChart();
    }
}

// Event listeners
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchProducts(e.target.value);
    }, 300); // Debounce search
});

searchButton.addEventListener('click', () => {
    searchProducts(searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchProducts(searchInput.value);
    }
});

closeModal.addEventListener('click', closePriceModal);

priceModal.addEventListener('click', (e) => {
    if (e.target === priceModal) {
        closePriceModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && priceModal.classList.contains('show')) {
        closePriceModal();
    }
});

// Make showPriceHistory available globally
window.showPriceHistory = showPriceHistory;

// Initialize on page load
initializePriceHistory();
displayEmptyState();

