// ============================================
// PRÔ ALE - FAZENDO ARTE
// Webstore JavaScript
// ============================================

// Product Data
const products = [
    {
        id: 1,
        name: "Chaveiro Tabuada",
        category: "chaveiros",
        price: 18.30,
        priceText: "R$ 18,30",
        description: "Tabuada do 1 ao 10 com argola articulada para prender onde quiser. Escolha o seu tema e personalize com o seu nome!",
        details: "Inclui tabuadas de 1 a 10 • Argola articulada • Personalizável",
        image: "🔢",
        badge: "Popular"
    },
    {
        id: 2,
        name: "Chaveiro Porta Post-it",
        category: "chaveiros",
        price: 13.00,
        priceText: "R$ 13,00",
        description: "Post-it 5,5x4,5cm com correntinha com fecho canoa. Personalize com o seu nome e tema!",
        details: "Post-it incluso • Correntinha com fecho canoa • Personalizável",
        image: "📝",
        badge: null
    },
    {
        id: 3,
        name: "Planner Slim 2 em 1",
        category: "agendas",
        price: 70.60,
        priceText: "A partir de R$ 70,60",
        isStartingPrice: true,
        description: "Planner com calendário 2026, checklist, dados pessoais e planner semanal. Escolha o seu tema e personalize a capa com o seu nome!",
        details: "Medida: 21cm x 11,5cm • Calendário 2026 • Checklist • Dados pessoais • Planner semanal",
        image: "📅",
        badge: "Novo"
    },
    {
        id: 4,
        name: "Calendário de Mesa Mini",
        category: "acessorios",
        price: 13.50,
        priceText: "R$ 13,50",
        description: "Mini calendário de mesa tamanho 8x8,5cm. Papel calendário fosco 120g com base acabamento fosco.",
        details: "Tamanho: 8x8,5cm • Papel fosco 120g • Base com acabamento fosco",
        image: "🗓️",
        badge: null
    },
    {
        id: 5,
        name: "Calendário de Mesa A6",
        category: "acessorios",
        price: 17.90,
        priceText: "R$ 17,90",
        description: "Calendário A6 com espaço para anotações. Tamanho 15,5x11cm, papel calendário fosco 120g com base acabamento holográfico.",
        details: "Tamanho: 15,5x11cm • Espaço para anotações • Acabamento holográfico",
        image: "📆",
        badge: null
    },
    {
        id: 6,
        name: "Bloco Parafuso",
        category: "cadernos",
        price: 49.80,
        priceText: "A partir de R$ 49,80",
        isStartingPrice: true,
        description: "Bloco com miolo personalizável de acordo com sua necessidade. Disponível em 80 ou 100 folhas.",
        details: "Medida: A5 - 21,5x15,5cm • 80 ou 100 folhas • Miolo personalizável",
        image: "📓",
        badge: null
    },
    {
        id: 7,
        name: "Caderno Argolado",
        category: "cadernos",
        price: 61.30,
        priceText: "A partir de R$ 61,30",
        isStartingPrice: true,
        description: "Caderno com argolas que permite reposicionamento das folhas. Miolo personalizado de acordo com a sua necessidade.",
        details: "Tamanhos: Universitário, Colegial, A5, A6 • 80, 100 ou 200 folhas • Reposicionável",
        image: "📒",
        badge: null
    },
    {
        id: 8,
        name: "Cadernos Personalizados",
        category: "cadernos",
        price: 59.90,
        priceText: "A partir de R$ 59,90",
        isStartingPrice: true,
        description: "Cadernos com miolos personalizados combinando com a capa. Escolha seu tema e personalize com seu nome na capa!",
        details: "Todas as medidas disponíveis • 80 a 200 folhas • Wire-o fracionado ou inteiro",
        image: "📕",
        badge: "Popular"
    },
    {
        id: 9,
        name: "Livro de Colorir",
        category: "acessorios",
        price: 33.20,
        priceText: "A partir de R$ 33,20",
        isStartingPrice: true,
        description: "Livro de colorir nos tamanhos A5 e A6. Consulte os temas disponíveis e personalize a capa com o seu nome!",
        details: "Tamanhos: A5 e A6 • Diversos temas disponíveis • Capa personalizável",
        image: "🎨",
        badge: null
    },
    {
        id: 10,
        name: "Agendas",
        category: "agendas",
        price: 78.00,
        priceText: "A partir de R$ 78,00",
        isStartingPrice: true,
        description: "Agendas nos formatos de 1, 2 ou 3 dias por página. Consulte os tamanhos e modelos disponíveis.",
        details: "1, 2 ou 3 dias por página • Diversos tamanhos • Personalizável",
        image: "📖",
        badge: null
    },
    {
        id: 11,
        name: "Agendas 2 em 1",
        category: "agendas",
        price: 78.00,
        priceText: "A partir de R$ 78,00",
        isStartingPrice: true,
        description: "Agenda com encadernação wire-o e parafuso no mesmo produto. Praticidade e estilo em um só lugar!",
        details: "Wire-o + Parafuso • Design exclusivo • Personalizável",
        image: "📚",
        badge: "Exclusivo"
    },
    {
        id: 12,
        name: "Marca-páginas Magnético",
        category: "acessorios",
        price: 5.30,
        priceText: "R$ 5,30",
        description: "Marca-páginas magnético com diversos designs. Perfeito para seus livros e cadernos!",
        details: "Fechamento magnético • Diversos designs • Compacto",
        image: "🔖",
        badge: null
    },
    {
        id: 13,
        name: "Marca-páginas com Tassel",
        category: "acessorios",
        price: 4.90,
        priceText: "R$ 4,90",
        description: "Marca-páginas comum com tassel decorativo em fios de seda, algodão ou couro.",
        details: "Com tassel decorativo • Diversos designs artísticos • Elegante",
        image: "📑",
        badge: null
    },
    {
        id: 14,
        name: "Marca-páginas Comum",
        category: "acessorios",
        price: 3.00,
        priceText: "R$ 3,00",
        description: "Marca-páginas comum com designs exclusivos. Simples e funcional!",
        details: "Design simples • Diversos modelos • Econômico",
        image: "🏷️",
        badge: null
    }
];

// State
let cart = JSON.parse(localStorage.getItem('proale-cart')) || [];
let currentProduct = null;
let quantity = 1;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const modalOverlay = document.getElementById('modalOverlay');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const addToCartBtn = document.getElementById('addToCartBtn');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const qtyValue = document.getElementById('qtyValue');
const filterBtns = document.querySelectorAll('.filter-btn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', checkout);

    // Modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    addToCartBtn.addEventListener('click', addToCart);
    qtyMinus.addEventListener('click', decreaseQty);
    qtyPlus.addEventListener('click', increaseQty);

    // Filter
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.category);
        });
    });

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.add('active'));
    mobileMenuClose.addEventListener('click', () => mobileMenu.classList.remove('active'));

    // Mobile nav links
    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('active'));
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartSidebar();
            closeModal();
            mobileMenu.classList.remove('active');
        }
    });
}

// Render Products
function renderProducts(category) {
    const filtered = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            ${product.badge ? `<span class="product-badge ${product.badge === 'Novo' ? 'new' : ''}">${product.badge}</span>` : ''}
            <div class="product-image">
                <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:5rem;background:linear-gradient(135deg, #ffc2d4 0%, #b2ebf2 100%);">
                    ${product.image}
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        ${product.isStartingPrice ? '<small>A partir de</small>' : ''}
                        R$ ${product.price.toFixed(2).replace('.', ',')}
                    </div>
                    <button class="add-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
                        🛒
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'chaveiros': 'Chaveiros',
        'cadernos': 'Cadernos',
        'agendas': 'Agendas & Planners',
        'acessorios': 'Acessórios'
    };
    return names[category] || category;
}

// Open Product Modal
function openProductModal(productId) {
    currentProduct = products.find(p => p.id === productId);
    quantity = 1;

    if (!currentProduct) return;

    document.getElementById('modalImage').innerHTML = `
        <div style="font-size:8rem;">${currentProduct.image}</div>
    `;
    document.getElementById('modalCategory').textContent = getCategoryName(currentProduct.category);
    document.getElementById('modalTitle').textContent = currentProduct.name;
    document.getElementById('modalDescription').textContent = currentProduct.description;
    document.getElementById('modalDetails').innerHTML = `<p>${currentProduct.details}</p>`;
    document.getElementById('modalPrice').innerHTML = `
        ${currentProduct.isStartingPrice ? '<small>A partir de </small>' : ''}
        R$ ${currentProduct.price.toFixed(2).replace('.', ',')}
    `;
    qtyValue.textContent = quantity;

    modalOverlay.classList.add('active');
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modalOverlay.classList.remove('active');
    productModal.classList.remove('active');
    document.body.style.overflow = '';
    currentProduct = null;
    quantity = 1;
}

// Quantity Controls
function increaseQty() {
    quantity++;
    qtyValue.textContent = quantity;
}

function decreaseQty() {
    if (quantity > 1) {
        quantity--;
        qtyValue.textContent = quantity;
    }
}

// Add to Cart
function addToCart() {
    if (!currentProduct) return;

    const existingItem = cart.find(item => item.id === currentProduct.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartUI();
    closeModal();
    showToast('Produto adicionado ao carrinho!');
}

// Quick Add to Cart
function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast('Produto adicionado ao carrinho!');
}

// Update Cart Item Quantity
function updateCartItemQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartUI();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Produto removido do carrinho');
}

// Save Cart
function saveCart() {
    localStorage.setItem('proale-cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <span class="cart-empty-icon">🛒</span>
                <p>Seu carrinho está vazio</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg, #ffc2d4 0%, #b2ebf2 100%);">
                        ${item.image}
                    </div>
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" onclick="updateCartItemQty(${item.id}, -1)">−</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Cart Sidebar
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Checkout via WhatsApp
function checkout() {
    if (cart.length === 0) {
        showToast('Seu carrinho está vazio!');
        return;
    }

    let message = '🎨 *Pedido Prô Ale - Fazendo Arte*\\n\\n';
    message += '*Itens do pedido:*\\n';

    cart.forEach(item => {
        message += `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `\\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;
    message += '\\n\\n_Por favor, informe os detalhes de personalização de cada item!_';

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
