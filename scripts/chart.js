// Chart.js integration for price history
let priceChart = null;

// Initialize chart
function initializeChart(productId) {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;
    
    // Destroy existing chart if any
    if (priceChart) {
        priceChart.destroy();
    }
    
    const priceHistory = getPriceHistory(productId);
    
    if (priceHistory.length === 0) {
        // Generate sample data for demonstration
        generateSamplePriceHistory(productId);
        const updatedHistory = getPriceHistory(productId);
        createChart(ctx, updatedHistory);
    } else {
        createChart(ctx, priceHistory);
    }
}

// Generate sample price history for demonstration
function generateSamplePriceHistory(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    if (!product) return;
    
    const priceHistory = JSON.parse(localStorage.getItem('priceHistory') || '{}');
    const history = [];
    
    // Generate 30 days of price history with some variation
    const basePrices = {
        flipkart: product.prices.flipkart.price,
        amazon: product.prices.amazon.price,
        walmart: product.prices.walmart.price,
        ebay: product.prices.ebay.price
    };
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        // Add some random variation (-5% to +5%)
        history.push({
            date: dateStr,
            flipkart: Math.round(basePrices.flipkart * (1 + (Math.random() - 0.5) * 0.1)),
            amazon: Math.round(basePrices.amazon * (1 + (Math.random() - 0.5) * 0.1)),
            walmart: Math.round(basePrices.walmart * (1 + (Math.random() - 0.5) * 0.1)),
            ebay: Math.round(basePrices.ebay * (1 + (Math.random() - 0.5) * 0.1))
        });
    }
    
    priceHistory[productId] = history;
    localStorage.setItem('priceHistory', JSON.stringify(priceHistory));
}

// Create Chart.js chart
function createChart(ctx, priceHistory) {
    // Set chart container height based on screen size
    const chartContainer = ctx.parentElement;
    if (window.innerWidth <= 480) {
        chartContainer.style.height = '300px';
    } else if (window.innerWidth <= 768) {
        chartContainer.style.height = '350px';
    } else {
        chartContainer.style.height = '450px';
    }
    
    const labels = priceHistory.map(entry => {
        const date = new Date(entry.date);
        // Use shorter format for mobile
        if (window.innerWidth <= 480) {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const flipkartData = priceHistory.map(entry => entry.flipkart);
    const amazonData = priceHistory.map(entry => entry.amazon);
    const walmartData = priceHistory.map(entry => entry.walmart);
    const ebayData = priceHistory.map(entry => entry.ebay);
    
    // Adjust font sizes for mobile
    const isMobile = window.innerWidth <= 768;
    
    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Flipkart',
                    data: flipkartData,
                    borderColor: '#2874f0',
                    backgroundColor: 'rgba(40, 116, 240, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Amazon',
                    data: amazonData,
                    borderColor: '#ff9900',
                    backgroundColor: 'rgba(255, 153, 0, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Walmart',
                    data: walmartData,
                    borderColor: '#0071ce',
                    backgroundColor: 'rgba(0, 113, 206, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'eBay',
                    data: ebayData,
                    borderColor: '#0064d2',
                    backgroundColor: 'rgba(0, 100, 210, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Price Trends Over Time',
                    font: {
                        size: isMobile ? 14 : 16,
                        weight: 'bold'
                    },
                    padding: {
                        top: 10,
                        bottom: isMobile ? 15 : 20
                    }
                },
                legend: {
                    display: true,
                    position: isMobile ? 'bottom' : 'top',
                    labels: {
                        usePointStyle: true,
                        padding: isMobile ? 10 : 15,
                        font: {
                            size: isMobile ? 10 : 12
                        },
                        boxWidth: isMobile ? 10 : 12
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ₹${context.parsed.y.toLocaleString('en-IN')}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Date',
                        font: {
                            size: isMobile ? 10 : 12,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        font: {
                            size: isMobile ? 9 : 11
                        },
                        maxRotation: isMobile ? 45 : 0,
                        minRotation: isMobile ? 45 : 0
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Price (₹)',
                        font: {
                            size: isMobile ? 10 : 12,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        font: {
                            size: isMobile ? 9 : 11
                        },
                        callback: function(value) {
                            // Shorten large numbers on mobile
                            if (isMobile && value >= 100000) {
                                return '₹' + (value / 100000).toFixed(1) + 'L';
                            }
                            return '₹' + value.toLocaleString('en-IN');
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

// Destroy chart
function destroyChart() {
    if (priceChart) {
        priceChart.destroy();
        priceChart = null;
    }
}

// Handle window resize for chart responsiveness
window.addEventListener('resize', () => {
    if (priceChart) {
        priceChart.resize();
    }
});

