// Mock product database
const productsDatabase = [
    {
        id: "1",
        name: "Apple iPhone 15 Pro",
        description: "Latest iPhone with A17 Pro chip, 128GB storage, Titanium design",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 134900, link: "https://www.flipkart.com/search?q=iphone+15+pro" },
            amazon: { price: 139900, link: "https://www.amazon.in/s?k=iphone+15+pro" },
            walmart: { price: 129900, link: "https://www.walmart.com/search?q=iphone+15+pro" },
            ebay: { price: 132500, link: "https://www.ebay.com/sch/i.html?_nkw=iphone+15+pro" }
        }
    },
    {
        id: "2",
        name: "Samsung Galaxy S24 Ultra",
        description: "Premium Android smartphone with S Pen, 256GB, 12GB RAM",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 124999, link: "https://www.flipkart.com/search?q=samsung+galaxy+s24+ultra" },
            amazon: { price: 129999, link: "https://www.amazon.in/s?k=samsung+galaxy+s24+ultra" },
            walmart: { price: 119999, link: "https://www.walmart.com/search?q=samsung+galaxy+s24+ultra" },
            ebay: { price: 122999, link: "https://www.ebay.com/sch/i.html?_nkw=samsung+galaxy+s24+ultra" }
        }
    },
    {
        id: "3",
        name: "MacBook Pro 14-inch M3",
        description: "Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 199990, link: "https://www.flipkart.com/search?q=macbook+pro+m3" },
            amazon: { price: 204990, link: "https://www.amazon.in/s?k=macbook+pro+m3" },
            walmart: { price: 194990, link: "https://www.walmart.com/search?q=macbook+pro+m3" },
            ebay: { price: 197990, link: "https://www.ebay.com/sch/i.html?_nkw=macbook+pro+m3" }
        }
    },
    {
        id: "4",
        name: "Sony WH-1000XM5 Headphones",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 28990, link: "https://www.flipkart.com/search?q=sony+wh1000xm5" },
            amazon: { price: 29990, link: "https://www.amazon.in/s?k=sony+wh1000xm5" },
            walmart: { price: 27990, link: "https://www.walmart.com/search?q=sony+wh1000xm5" },
            ebay: { price: 28490, link: "https://www.ebay.com/sch/i.html?_nkw=sony+wh1000xm5" }
        }
    },
    {
        id: "5",
        name: "Nike Air Max 270",
        description: "Men's running shoes, size 10, Black/White colorway",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        category: "clothing",
        prices: {
            flipkart: { price: 8999, link: "https://www.flipkart.com/search?q=nike+air+max+270" },
            amazon: { price: 9499, link: "https://www.amazon.in/s?k=nike+air+max+270" },
            walmart: { price: 8499, link: "https://www.walmart.com/search?q=nike+air+max+270" },
            ebay: { price: 8799, link: "https://www.ebay.com/sch/i.html?_nkw=nike+air+max+270" }
        }
    },
    {
        id: "6",
        name: "Samsung 55-inch QLED 4K TV",
        description: "55-inch QLED Smart TV with HDR, 4K UHD resolution",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 89990, link: "https://www.flipkart.com/search?q=samsung+55+qled+tv" },
            amazon: { price: 92990, link: "https://www.amazon.in/s?k=samsung+55+qled+tv" },
            walmart: { price: 87990, link: "https://www.walmart.com/search?q=samsung+55+qled+tv" },
            ebay: { price: 88990, link: "https://www.ebay.com/sch/i.html?_nkw=samsung+55+qled+tv" }
        }
    },
    {
        id: "7",
        name: "Canon EOS R6 Mark II",
        description: "Mirrorless camera, 24MP, 4K video recording, Full-frame sensor",
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 219990, link: "https://www.flipkart.com/search?q=canon+eos+r6" },
            amazon: { price: 224990, link: "https://www.amazon.in/s?k=canon+eos+r6" },
            walmart: { price: 214990, link: "https://www.walmart.com/search?q=canon+eos+r6" },
            ebay: { price: 217990, link: "https://www.ebay.com/sch/i.html?_nkw=canon+eos+r6" }
        }
    },
    {
        id: "8",
        name: "Adidas Ultraboost 22",
        description: "Women's running shoes, size 8, White/Pink colorway",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
        category: "clothing",
        prices: {
            flipkart: { price: 12999, link: "https://www.flipkart.com/search?q=adidas+ultraboost" },
            amazon: { price: 13499, link: "https://www.amazon.in/s?k=adidas+ultraboost" },
            walmart: { price: 12499, link: "https://www.walmart.com/search?q=adidas+ultraboost" },
            ebay: { price: 12799, link: "https://www.ebay.com/sch/i.html?_nkw=adidas+ultraboost" }
        }
    },
    {
        id: "9",
        name: "iPad Air 5th Generation",
        description: "10.9-inch iPad with M1 chip, 64GB, Wi-Fi + Cellular",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 64990, link: "https://www.flipkart.com/search?q=ipad+air+5" },
            amazon: { price: 66990, link: "https://www.amazon.in/s?k=ipad+air+5" },
            walmart: { price: 62990, link: "https://www.walmart.com/search?q=ipad+air+5" },
            ebay: { price: 63990, link: "https://www.ebay.com/sch/i.html?_nkw=ipad+air+5" }
        }
    },
    {
        id: "10",
        name: "Dell XPS 15 Laptop",
        description: "15.6-inch laptop, Intel i7, 16GB RAM, 512GB SSD, NVIDIA RTX 3050",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 149990, link: "https://www.flipkart.com/search?q=dell+xps+15" },
            amazon: { price: 154990, link: "https://www.amazon.in/s?k=dell+xps+15" },
            walmart: { price: 144990, link: "https://www.walmart.com/search?q=dell+xps+15" },
            ebay: { price: 147990, link: "https://www.ebay.com/sch/i.html?_nkw=dell+xps+15" }
        }
    },
    {
        id: "11",
        name: "Apple Watch Series 9",
        description: "45mm GPS + Cellular, Aluminum case, Sport Band",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 49990, link: "https://www.flipkart.com/search?q=apple+watch+series+9" },
            amazon: { price: 51990, link: "https://www.amazon.in/s?k=apple+watch+series+9" },
            walmart: { price: 47990, link: "https://www.walmart.com/search?q=apple+watch+series+9" },
            ebay: { price: 48990, link: "https://www.ebay.com/sch/i.html?_nkw=apple+watch+series+9" }
        }
    },
    {
        id: "12",
        name: "Bose QuietComfort 45",
        description: "Wireless noise-cancelling headphones, 24-hour battery life",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 24990, link: "https://www.flipkart.com/search?q=bose+quietcomfort+45" },
            amazon: { price: 25990, link: "https://www.amazon.in/s?k=bose+quietcomfort+45" },
            walmart: { price: 23990, link: "https://www.walmart.com/search?q=bose+quietcomfort+45" },
            ebay: { price: 24490, link: "https://www.ebay.com/sch/i.html?_nkw=bose+quietcomfort+45" }
        }
    },
    {
        id: "13",
        name: "AirPods Pro 2nd Gen",
        description: "Active Noise Cancellation, Spatial Audio, MagSafe Charging Case",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 22990, link: "https://www.flipkart.com/search?q=airpods+pro+2" },
            amazon: { price: 23990, link: "https://www.amazon.in/s?k=airpods+pro+2" },
            walmart: { price: 21990, link: "https://www.walmart.com/search?q=airpods+pro+2" },
            ebay: { price: 22490, link: "https://www.ebay.com/sch/i.html?_nkw=airpods+pro+2" }
        }
    },
    {
        id: "14",
        name: "PlayStation 5 Console",
        description: "PS5 Console with DualSense Wireless Controller, 825GB SSD",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 54990, link: "https://www.flipkart.com/search?q=playstation+5" },
            amazon: { price: 56990, link: "https://www.amazon.in/s?k=playstation+5" },
            walmart: { price: 52990, link: "https://www.walmart.com/search?q=playstation+5" },
            ebay: { price: 53990, link: "https://www.ebay.com/sch/i.html?_nkw=playstation+5" }
        }
    },
    {
        id: "15",
        name: "Nintendo Switch OLED",
        description: "7-inch OLED screen, 64GB storage, includes Joy-Con controllers",
        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop",
        category: "electronics",
        prices: {
            flipkart: { price: 34990, link: "https://www.flipkart.com/search?q=nintendo+switch+oled" },
            amazon: { price: 35990, link: "https://www.amazon.in/s?k=nintendo+switch+oled" },
            walmart: { price: 33990, link: "https://www.walmart.com/search?q=nintendo+switch+oled" },
            ebay: { price: 34490, link: "https://www.ebay.com/sch/i.html?_nkw=nintendo+switch+oled" }
        }
    }
];



