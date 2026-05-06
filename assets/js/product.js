function getProductFromURL() {
    const path = window.location.pathname;
    const fileName = path.substring(path.lastIndexOf('/') + 1);
    
    const productMap = {
        'product-echeveria.html': 1,
        'product-haworthia.html': 2,
        'product-aloe.html': 3,
        'product-aeonium.html': 4,
        'product-crassula.html': 5,
        'product-sedum.html': 6,
        'product-kalanchoe.html': 7,
        'product-echeveria-d.html': 8,
        'product-pachyphytum.html': 9,
        'product-sempervivum.html': 10,
        'product-stapelia.html': 11,
        'product-grinovia.html': 12
    };
    
    const productId = productMap[fileName];
    return productsData.find(p => p.id === productId);
}

function renderProductDetail() {
    const product = getProductFromURL();
    if (!product) return;
    
    const nameEl = document.getElementById('product-name');
    const priceEl = document.getElementById('product-price');
    const descEl = document.getElementById('product-description');
    const imageEl = document.getElementById('product-image');
    const featuresEl = document.getElementById('product-features');
    const zodiacEl = document.getElementById('product-zodiac');
    const lifestyleEl = document.getElementById('product-lifestyle');
    const careEl = document.getElementById('product-care');
    
    if (nameEl) nameEl.textContent = product.name;
    if (priceEl) priceEl.textContent = product.price.toFixed(2) + ' BYN';
    if (descEl) descEl.textContent = product.description;
    if (imageEl) {
        imageEl.src = product.image;
        imageEl.alt = product.name;
    }
    if (featuresEl) {
        featuresEl.innerHTML = `
            <li>Категория: ${product.category}</li>
            <li>Цена: ${product.price.toFixed(2)} BYN</li>
            <li>Доступен для заказа</li>
        `;
    }
    if (zodiacEl) zodiacEl.textContent = product.suitable_for.zodiac;
    if (lifestyleEl) lifestyleEl.textContent = product.suitable_for.lifestyle;
    if (careEl) careEl.textContent = product.care;
}

document.addEventListener('DOMContentLoaded', renderProductDetail);
