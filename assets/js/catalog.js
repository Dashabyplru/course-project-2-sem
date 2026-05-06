function filterProducts() {
    const checkboxes = document.querySelectorAll('.filters input[type="checkbox"]:checked');
    const categories = Array.from(checkboxes).filter(cb => 
        ['rosette', 'succulent', 'tree', 'flowering'].includes(cb.value)
    ).map(cb => cb.value);
    
    const priceFilters = Array.from(checkboxes).filter(cb => 
        ['low', 'medium', 'high'].includes(cb.value)
    );
    
    let filtered = [...productsData];
    
    if (categories.length > 0) {
        filtered = filtered.filter(p => categories.includes(p.category));
    }
    
    if (priceFilters.length > 0) {
        filtered = filtered.filter(p => {
            return priceFilters.some(filter => {
                if (filter.value === 'low') return p.price < 20;
                if (filter.value === 'medium') return p.price >= 20 && p.price <= 35;
                if (filter.value === 'high') return p.price > 35;
            });
        });
    }
    
    const container = document.getElementById('products-container');
    if (container) {
        container.innerHTML = filtered.map(product => createProductCard(product)).join('');
        
        if (filtered.length === 0) {
            container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px;">Нет товаров по выбранным критериям</p>';
        }
    }
}

function initCatalogPage() {
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = productsData.map(product => createProductCard(product)).join('');
    }
}

document.addEventListener('DOMContentLoaded', initCatalogPage);
