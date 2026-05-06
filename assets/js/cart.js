function renderCart() {
    const cartContent = document.getElementById('cart-content');
    if (!cartContent) return;

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <svg viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="40" stroke="#ccc" stroke-width="2"/>
                    <path d="M30 45 L45 45 M55 45 L70 45 M30 55 L45 55 M55 55 L70 55" stroke="#ccc" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="50" cy="70" r="5" fill="#ccc"/>
                </svg>
                <p>Ваша корзина пуста</p>
                <a href="catalog.html" class="btn">Перейти в каталог</a>
            </div>
        `;
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartContent.innerHTML = `
        <div class="cart-items">
            ${cart.map(item => `
                <div class="cart-item">
                    <div class="item-image">
                        ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : getPlantSVG(item.name)}
                    </div>
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price.toFixed(2)} BYN</p>
                    </div>
                    <div class="item-price">${(item.price * item.quantity).toFixed(2)} BYN</div>
                    <div class="item-actions">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Удалить</button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="cart-summary">
            <h3>Итого</h3>
            <div class="total">
                <span>Сумма заказа:</span>
                <span>${total.toFixed(2)} BYN</span>
            </div>
            <button class="checkout-btn" onclick="checkout()">Оформить заказ</button>
        </div>
    `;
}

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.style.display = 'block';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
        modal.style.zIndex = '1000';
    } else {
        alert('Ошибка: модальное окно не найдено');
    }
}

function closeModal() {
    const modal = document.getElementById('order-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function submitOrder(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    // Validate name
    if (name === '') {
        alert('Пожалуйста, введите ваше имя');
        document.getElementById('name').focus();
        return false;
    }
    
    // Validate email
    if (email === '') {
        alert('Пожалуйста, введите ваш email');
        document.getElementById('email').focus();
        return false;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Пожалуйста, введите корректный email адрес');
        document.getElementById('email').focus();
        return false;
    }
    
    // Validate phone
    if (phone === '') {
        alert('Пожалуйста, введите ваш номер телефона');
        document.getElementById('phone').focus();
        return false;
    }
    
    const phonePattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phonePattern.test(phone)) {
        alert('Пожалуйста, введите корректный номер телефона');
        document.getElementById('phone').focus();
        return false;
    }
    
    const orderDetails = cart.map(item => `${item.name} - ${item.quantity} шт. (${(item.price * item.quantity).toFixed(2)} BYN)`).join('\n');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    
    const templateParams = {
        from_name: name,
        from_email: email,
        from_phone: phone,
        order_details: orderDetails,
        total: total
    };
    
    if (typeof emailjs !== 'undefined') {
        emailjs.send('service_os4f77z', 'template_vab4e2r', templateParams)
            .then(function(response) {
                alert('Спасибо за заказ! Мы свяжемся с вами в ближайшее время.');
                cart = [];
                localStorage.setItem('flowerLoverCart', JSON.stringify(cart));
                updateCartCount();
                renderCart();
                closeModal();
                document.getElementById('order-form').reset();
            }, function(error) {
                alert('Ошибка при отправке заказа. Пожалуйста, свяжитесь с нами по телефону.');
            });
    } else {
        alert('Спасибо за заказ! Мы свяжемся с вами в ближайшее время.');
        cart = [];
        localStorage.setItem('flowerLoverCart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        closeModal();
        if (document.getElementById('order-form')) {
            document.getElementById('order-form').reset();
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    updateCartCount();
});
