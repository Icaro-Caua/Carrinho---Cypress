// Professor faço esses comentários para poder gravar na mente cada função e assim poder treinar 
// Dados dos produtos disponíveis na loja -- Somente produtos

const products = [
    { id: 'prod01', name: 'Notebook', price: 2500.00, imageUrl: 'https://img.terabyteshop.com.br/produto/g/notebook-gamer-superframe-force-intel-core-i5-12450h-rtx-4050-6gb-16gb-ddr4-ssd-1tb_185157.jpg' },
    { id: 'prod02', name: 'Mouse Gamer', price: 150.00, imageUrl: 'https://lojagoldentec.vteximg.com.br/arquivos/ids/161080-1000-1000/mouse-gamer-12000-dpi-space-com-led-e-7-botoes-gt-gamer-48211-01-min.jpg?v=637919593478900000https://images.tcdn.com.br/img/img_prod/406359/teclado_mecanico_lumini_switch_blue_layout_60_abnt2_compacto_transparente_anti_ghosting_100_usb_evol_6649_1_4540c22827a840782a54caec2bcdbbe4.jpghttps://cdn.sistemawbuy.com.br/arquivos/a4456ac015133534fb513a1cb95ceb43/produtos/67008d67b40ea/tec-tom-3-6700941d8ca52.jpg' },
    { id: 'prod04', name: 'Monitor 24"', price: 950.00, imageUrl: 'https://img.terabyteshop.com.br/produto/g/monitor-gamer-duex-24-pol-full-hd-ips-165hz-1ms-hdmidp-dx240zg-165hz_210769.jpg' }
];

// Criação do Carrinho
let cart = [];

// Elementos do DOM
const productGridEl = document.getElementById('product-grid');
const cartIconEl = document.querySelector('.cart-icon-container');
const cartItemCountEl = document.querySelector('.cart-item-count');
const cartModalEl = document.getElementById('cart-modal');
const modalCartItemsEl = document.getElementById('modal-cart-items');
const modalCartTotalEl = document.getElementById('modal-cart-total');
const closeModalBtn = document.querySelector('.close-button');
const modalClearCartBtn = document.getElementById('modal-clear-cart-btn');

// Função para renderizar os produtos na página em um grid
function renderProducts() {
    productGridEl.innerHTML = products.map(product => `
        <div class="product-item">
            <img src="${product.imageUrl}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">R$${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">Adicionar ao Carrinho</button>
        </div>
    `).join('');
}

// Função para renderizar o carrinho no modal e o total
function renderCart() {
    // Verifica se o carrinho está vazio
    if (cart.length === 0) {
        modalCartItemsEl.innerHTML = '<p class="empty-cart-message">Seu carrinho está vazio. Adicione seus itens aqui!</p>';
        modalClearCartBtn.style.display = 'none'; // Esconde o botão de esvaziar
    } else {
        modalCartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.imageUrl}" alt="${item.name}">
                <div>
                    <span>${item.name}</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                    </div>
                </div>
                <span>R$${(item.price * item.quantity).toFixed(2)}</span>
                <button class="remove-btn" data-id="${item.id}">Remover</button>
            </div>
        `).join('');
        modalClearCartBtn.style.display = 'block'; // Mostra o botão de esvaziar
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    modalCartTotalEl.textContent = total.toFixed(2);
    cartItemCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Função para adicionar produto ao carrinho
function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const productToAdd = products.find(product => product.id === productId);
        cart.push({ ...productToAdd, quantity: 1 });
    }
    renderCart();
}

// Função para remover produto do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

// Função para atualizar a quantidade de um produto no carrinho
function updateQuantity(productId, action) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (action === 'increase') {
            item.quantity++;
        } else if (action === 'decrease' && item.quantity > 1) {
            item.quantity--;
        } else if (action === 'decrease' && item.quantity === 1) {
            removeFromCart(productId);
            return;
        }
        renderCart();
    }
}

// Função para limpar o carrinho
function clearCart() {
    cart = [];
    renderCart();
}

// ListagemS
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('add-to-cart-btn')) {
        addToCart(event.target.dataset.id);
    } else if (event.target.classList.contains('remove-btn')) {
        removeFromCart(event.target.dataset.id);
    } else if (event.target.classList.contains('quantity-btn')) {
        updateQuantity(event.target.dataset.id, event.target.dataset.action);
    }
});

// Abre o modal e renderiza o carrinho -- Important
cartIconEl.addEventListener('click', () => {
    cartModalEl.style.display = "block";
    renderCart();
});

// Fecha o modal -- Importante 
closeModalBtn.addEventListener('click', () => {
    cartModalEl.style.display = "none";
});

window.addEventListener('click', (event) => {
    if (event.target == cartModalEl) {
        cartModalEl.style.display = "none";
    }
});

modalClearCartBtn.addEventListener('click', clearCart);

// Inicia 
renderProducts();
renderCart();