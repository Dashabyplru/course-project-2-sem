const productsData = [
    {
        id: 1,
        name: "Эхеверия",
        price: 25.00,
        image: "assets/images/echeveria.webp",
        description: "Эхеверия - изящный суккулент с мясистыми листьями, образующими розетку. Отлично подходит для создания миниатюрных садов.",
        care: "Умеренный полив 1 раз в 10 дней, яркое освещение, температура 18-25°C",
        suitable_for: {
            zodiac: "Телец",
            lifestyle: "Любители минимализма, занятые люди"
        },
        category: "rosette"
    },
    {
        id: 2,
        name: "Хавортия",
        price: 18.00,
        image: "assets/images/haworthia.jpg",
        description: "Хавортия - компактный суккулент с мясистыми листьями в форме звезды. Неприхотлив и идеален для начинающих цветоводов.",
        care: "Полив 1 раз в 14 дней, полутень, температура 15-25°C",
        suitable_for: {
            zodiac: "Скорпион",
            lifestyle: "Новички в цветоводстве, люди с ограниченным временем"
        },
        category: "succulent"
    },
    {
        id: 3,
        name: "Алоэ Вера",
        price: 35.00,
        image: "assets/images/aloe.webp",
        description: "Алоэ Вера - лечебный суккулент с целебным гелем внутри листьев. Пользуется популярностью за полезные свойства и простоту ухода.",
        care: "Полив 1 раз в 14-20 дней, яркий свет, температура 20-30°C",
        suitable_for: {
            zodiac: "Лев",
            lifestyle: "Ценители здоровья, любители комнатных растений"
        },
        category: "medicinal"
    },
    {
        id: 4,
        name: "Эониум",
        price: 28.00,
        image: "assets/images/aeonium.jpg",
        description: "Эониум - эффектный суккулент с плоскими розетками на длинных стеблях. Создает атмосферу средиземноморского сада.",
        care: "Полив 1 раз в 10 дней, яркое освещение, температура 18-25°C",
        suitable_for: {
            zodiac: "Водолей",
            lifestyle: "Творческие натуры, коллекционеры растений"
        },
        category: "rosette"
    },
    {
        id: 5,
        name: "Крассула (Денежное дерево)",
        price: 45.00,
        image: "assets/images/crassula.jpg",
        description: "Крассула или Денежное дерево - популярный суккулент с толстыми округлыми листьями. Символизирует удачу и процветание.",
        care: "Полив 1 раз в 14 дней, яркий свет, температура 18-25°C",
        suitable_for: {
            zodiac: "Козерог",
            lifestyle: "Бизнесмены, люди стремящиеся к успеху"
        },
        category: "tree"
    },
    {
        id: 6,
        name: "Седум (Очиток)",
        price: 15.00,
        image: "assets/images/sedum.jpg",
        description: "Седум - разнообразный род суккулентов с мясистыми листьями. Отлично подходит для подвесных кашпо и рокариев.",
        care: "Полив 1 раз в 10-12 дней, яркое освещение, температура 15-25°C",
        suitable_for: {
            zodiac: "Близнецы",
            lifestyle: "Любители экспериментов, садоводы"
        },
        category: "groundcover"
    },
    {
        id: 7,
        name: "Каланхоэ",
        price: 22.00,
        image: "assets/images/kalanchoe.png",
        description: "Каланхоэ - цветущий суккулент с яркими соцветиями. Порадует цветением в зимние месяцы.",
        care: "Полив 1 раз в 10 дней, яркий свет, температура 18-25°C",
        suitable_for: {
            zodiac: "Рак",
            lifestyle: "Любители цветущих растений, романтики"
        },
        category: "flowering"
    },
    {
        id: 8,
        name: "Эчеверия Дребберги",
        price: 32.00,
        image: "assets/images/echeveria-d.jpg",
        description: "Эчеверия Дребберги - изящный сорт с розовыми кончиками листьев. Создает ощущение нежности и воздушности.",
        care: "Умеренный полив, яркое освещение, температура 18-25°C",
        suitable_for: {
            zodiac: "Весы",
            lifestyle: "Эстеты, любители нежных растений"
        },
        category: "rosette"
    },
    {
        id: 9,
        name: "Пахифитум",
        price: 30.00,
        image: "assets/images/pachyphytum.jpg",
        description: "Пахифитум - очаровательный суккулент с толстыми, словно надутыми листьями голубоватого оттенка. Напоминает виноградные гроздья.",
        care: "Полив 1 раз в 14 дней, яркий свет, температура 20-25°C",
        suitable_for: {
            zodiac: "Овен",
            lifestyle: "Активные люди, ценители необычных растений"
        },
        category: "rosette"
    },
    {
        id: 10,
        name: "Молодило (Каменная роза)",
        price: 12.00,
        image: "assets/images/sempervivum.webp",
        description: "Молодило или Каменная роза - морозостойкий суккулент, образующий плотные розетки. Идеален для альпийских горок и крыш.",
        care: "Полив 1 раз в 20 дней, яркое солнце, температура 15-25°C",
        suitable_for: {
            zodiac: "Дева",
            lifestyle: "Практичные люди, садоводы"
        },
        category: "rosette"
    },
    {
        id: 11,
        name: "Стапелия",
        price: 25.00,
        image: "assets/images/stapelia.jpg",
        description: "Стапелия - необычный суккулент с экзотическими цветками, напоминающими морскую звезду. Неприхотлив и засухоустойчив.",
        care: "Полив 1 раз в 14 дней, полутень, температура 18-25°C",
        suitable_for: {
            zodiac: "Стрелец",
            lifestyle: "Путешественники, любители экзотики"
        },
        category: "flowering"
    },
    {
        id: 12,
        name: "Гриновия",
        price: 20.00,
        image: "assets/images/grinovia.jpg",
        description: "Гриновия - редкий миниатюрный суккулент с изящными спиралевидными листьями. Подходит для террариумов и флорариумов.",
        care: "Полив 1 раз в 14 дней, рассеянный свет, температура 18-22°C",
        suitable_for: {
            zodiac: "Рыбы",
            lifestyle: "Мечтатели, любители миниатюр"
        },
        category: "succulent"
    }
];

let cart = JSON.parse(localStorage.getItem('flowerLoverCart')) || [];

function getPlantSVG(name) {
    const svgs = {
        'Эхеверия': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="65" r="40" fill="#E8F5E9"/>
            <ellipse cx="60" cy="50" rx="25" ry="20" fill="#4A7C59"/>
            <ellipse cx="45" cy="45" rx="15" ry="12" fill="#8FBC8F"/>
            <ellipse cx="75" cy="45" rx="15" ry="12" fill="#8FBC8F"/>
            <ellipse cx="60" cy="40" rx="12" ry="10" fill="#A8D8A8"/>
        </svg>`,
        'Хавортия': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="45" fill="#E8F5E9"/>
            <path d="M60 25 L65 45 L75 50 L65 55 L60 75 L55 55 L45 50 L55 45 Z" fill="#4A7C59"/>
            <path d="M60 30 L63 42 L70 45 L63 48 L60 62 L57 48 L50 45 L57 42 Z" fill="#8FBC8F"/>
            <path d="M60 35 L62 42 L66 44 L62 46 L60 55 L58 46 L54 44 L58 42 Z" fill="#A8D8A8"/>
        </svg>`,
        'Алоэ Вера': `<svg viewBox="0 0 120 120" fill="none">
            <rect x="45" y="25" width="30" height="70" rx="15" fill="#E8F5E9"/>
            <path d="M50 30 Q60 20 70 30 L70 80 Q60 90 50 80 Z" fill="#4A7C59"/>
            <path d="M55 35 Q60 28 65 35 L65 75 Q60 82 55 75 Z" fill="#8FBC8F"/>
            <path d="M58 40 Q60 36 62 40 L62 70 Q60 74 58 70 Z" fill="#A8D8A8"/>
        </svg>`,
        'Эониум': `<svg viewBox="0 0 120 120" fill="none">
            <rect x="55" y="90" width="10" height="20" fill="#4A7C59"/>
            <ellipse cx="60" cy="55" rx="35" ry="30" fill="#4A7C59"/>
            <ellipse cx="50" cy="50" rx="20" ry="18" fill="#8FBC8F"/>
            <ellipse cx="70" cy="50" rx="20" ry="18" fill="#8FBC8F"/>
            <ellipse cx="60" cy="45" rx="15" ry="12" fill="#A8D8A8"/>
        </svg>`,
        'Крассула (Денежное дерево)': `<svg viewBox="0 0 120 120" fill="none">
            <rect x="50" y="70" width="20" height="35" fill="#8B4513"/>
            <ellipse cx="60" cy="40" rx="35" ry="30" fill="#4A7C59"/>
            <circle cx="45" cy="35" r="12" fill="#8FBC8F"/>
            <circle cx="75" cy="35" r="12" fill="#8FBC8F"/>
            <circle cx="60" cy="25" r="10" fill="#A8D8A8"/>
            <circle cx="40" cy="50" r="8" fill="#8FBC8F"/>
            <circle cx="80" cy="50" r="8" fill="#8FBC8F"/>
        </svg>`,
        'Седум (Очиток)': `<svg viewBox="0 0 120 120" fill="none">
            <path d="M60 95 L55 75 L50 70 L55 65 L60 70 L65 65 L70 70 L65 75 Z" fill="#4A7C59"/>
            <path d="M60 85 L55 65 L50 60 L55 55 L60 60 L65 55 L70 60 L65 65 Z" fill="#8FBC8F"/>
            <path d="M60 75 L56 60 L52 56 L56 52 L60 56 L64 52 L68 56 L64 60 Z" fill="#A8D8A8"/>
        </svg>`,
        'Каланхоэ': `<svg viewBox="0 0 120 120" fill="none">
            <rect x="50" y="50" width="20" height="55" fill="#4A7C59"/>
            <circle cx="40" cy="40" r="12" fill="#E57373"/>
            <circle cx="60" cy="35" r="10" fill="#E57373"/>
            <circle cx="80" cy="40" r="12" fill="#E57373"/>
            <circle cx="50" cy="30" r="8" fill="#EF5350"/>
            <circle cx="70" cy="28" r="9" fill="#EF5350"/>
        </svg>`,
        'Эчеверия Дребберги': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="65" r="40" fill="#E8F5E9"/>
            <ellipse cx="60" cy="50" rx="28" ry="22" fill="#4A7C59"/>
            <ellipse cx="45" cy="45" rx="18" ry="14" fill="#D4A5A5"/>
            <ellipse cx="75" cy="45" rx="18" ry="14" fill="#D4A5A5"/>
            <ellipse cx="60" cy="40" rx="14" ry="11" fill="#E8B4B4"/>
        </svg>`,
        'Пахифитум': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="45" fill="#E8F5E9"/>
            <ellipse cx="60" cy="45" rx="25" ry="20" fill="#87CEEB"/>
            <ellipse cx="45" cy="42" rx="15" ry="12" fill="#ADD8E6"/>
            <ellipse cx="75" cy="42" rx="15" ry="12" fill="#ADD8E6"/>
            <ellipse cx="60" cy="38" rx="12" ry="10" fill="#B0E0E6"/>
        </svg>`,
        'Молодило (Каменная роза)': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="45" fill="#E8F5E9"/>
            <ellipse cx="60" cy="50" rx="30" ry="25" fill="#4A7C59"/>
            <ellipse cx="48" cy="45" rx="18" ry="15" fill="#8FBC8F"/>
            <ellipse cx="72" cy="45" rx="18" ry="15" fill="#8FBC8F"/>
            <ellipse cx="60" cy="40" rx="15" ry="12" fill="#A8D8A8"/>
            <ellipse cx="60" cy="35" rx="10" ry="8" fill="#90EE90"/>
        </svg>`,
        'Стапелия': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="45" fill="#E8F5E9"/>
            <path d="M60 35 L55 50 L45 55 L55 60 L55 75 L65 75 L65 60 L75 55 L65 50 Z" fill="#8B4513"/>
            <path d="M60 40 L57 50 L50 53 L57 57 L57 68 L63 68 L63 57 L70 53 L63 50 Z" fill="#D2691E"/>
        </svg>`,
        'Гриновия': `<svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="45" fill="#E8F5E9"/>
            <path d="M60 30 Q65 45 60 60 Q55 75 60 90" stroke="#4A7C59" stroke-width="8" fill="none"/>
            <path d="M60 35 Q50 45 55 55" stroke="#8FBC8F" stroke-width="6" fill="none"/>
            <path d="M60 45 Q70 55 65 65" stroke="#8FBC8F" stroke-width="6" fill="none"/>
            <path d="M60 55 Q50 65 55 75" stroke="#A8D8A8" stroke-width="4" fill="none"/>
        </svg>`
    };
    return svgs[name] || svgs['Эхеверия'];
}

function createProductCard(product) {
    const productLinks = {
        1: 'product-echeveria.html',
        2: 'product-haworthia.html',
        3: 'product-aloe.html',
        4: 'product-aeonium.html',
        5: 'product-crassula.html',
        6: 'product-sedum.html',
        7: 'product-kalanchoe.html',
        8: 'product-echeveria-d.html',
        9: 'product-pachyphytum.html',
        10: 'product-sempervivum.html',
        11: 'product-stapelia.html',
        12: 'product-grinovia.html'
    };
    return `
        <div class="product-card">
            <a href="${productLinks[product.id] || 'catalog.html'}">
                <div class="product-image">
                    <img src="${product.image || ''}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                    <div style="display:none;">${getPlantSVG(product.name)}</div>
                </div>
            </a>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toFixed(2)} BYN</p>
                <p>${product.description.substring(0, 80)}...</p>
                <div class="tags">
                    <span>${product.suitable_for.zodiac}</span>
                    <span>${product.suitable_for.lifestyle.split(',')[0]}</span>
                </div>
                <button class="btn" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
    `;
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('flowerLoverCart', JSON.stringify(cart));
        updateCartCount();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('flowerLoverCart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('flowerLoverCart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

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
    document.getElementById('order-modal').style.display = 'none';
}

function submitOrder(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    const orderDetails = cart.map(item => `${item.name} - ${item.quantity} шт. (${(item.price * item.quantity).toFixed(2)} BYN)`).join('\n');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    
    const templateParams = {
        from_name: name,
        from_email: email,
        from_phone: phone,
        order_details: orderDetails,
        total: total
    };
    
    emailjs.send( 'service_os4f77z','template_vab4e2r', templateParams)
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
}

function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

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

function submitForm(event) {
    event.preventDefault();
    alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
    event.target.reset();
}

function initPage() {
    updateCartCount();
    
    const productsPreview = document.getElementById('products-preview');
    if (productsPreview) {
        productsPreview.innerHTML = productsData.slice(0, 4).map(product => createProductCard(product)).join('');
    }
    
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = productsData.map(product => createProductCard(product)).join('');
    }
    
    const cartContent = document.getElementById('cart-content');
    if (cartContent) {
        renderCart();
    }
}

document.addEventListener('DOMContentLoaded', initPage);