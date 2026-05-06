function initIndexPage() {
    const productsPreview = document.getElementById('products-preview');
    if (productsPreview) {
        productsPreview.innerHTML = productsData.slice(0, 4).map(product => createProductCard(product)).join('');
    }
}

document.addEventListener('DOMContentLoaded', initIndexPage);
