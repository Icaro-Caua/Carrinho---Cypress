describe('Funcionalidade do Carrinho de Compras', () => {

  beforeEach(() => {
    // Visita a página inicial antes de cada teste 
    cy.visit('index.html');
  });


  it('deve adicionar um produto e o contador do carrinho deve ser 1', () => {
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('.cart-item-count').should('contain', '1');
  });

  it('deve adicionar múltiplos produtos diferentes e o contador deve ser o número de produtos', () => {
    cy.get('#product-grid .product-item:nth-child(1) .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:nth-child(2) .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:nth-child(3) .add-to-cart-btn').click();
    cy.get('.cart-item-count').should('contain', '3');
  });

  it('deve adicionar o mesmo produto várias vezes e o contador deve refletir a quantidade', () => {
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('.cart-item-count').should('contain', '3');
  });

  
  it('deve abrir e fechar o modal do carrinho corretamente', () => {
    // Abre o modal
    cy.get('.cart-icon-container').click();
    cy.get('#cart-modal').should('be.visible');

    // Fecha o modal pelo botão "X"
    cy.get('.close-button').click();
    cy.get('#cart-modal').should('not.be.visible');

    // Abre o modal novamente
    cy.get('.cart-icon-container').click();
    cy.get('#cart-modal').should('be.visible');
    
    // Fecha o modal clicando fora dele
    cy.get('body').click(0, 0);
    cy.get('#cart-modal').should('not.be.visible');
  });

  it('deve mostrar a mensagem de carrinho vazio quando não há itens', () => {
    cy.get('.cart-icon-container').click();
    cy.get('#cart-modal').should('be.visible');
    cy.get('.empty-cart-message').should('be.visible').and('contain', 'Seu carrinho está vazio.');
    cy.get('#modal-clear-cart-btn').should('not.be.visible');
  });

  it('aumentar a quantidade de um produto no carrinho', () => {
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('.cart-icon-container').click();
    cy.get('#modal-cart-items .cart-item').find('.quantity-btn[data-action="increase"]').click();
    cy.get('#modal-cart-items .cart-item').find('.quantity-controls span').should('contain', '2');
    cy.get('#modal-cart-total').should('contain', '5000.00'); // 2 * 2500
  });

  it('deve diminuir a quantidade de um produto no carrinho', () => {
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click(); // Adiciona 2 notebooks
    cy.get('.cart-icon-container').click();
    cy.get('#modal-cart-items .cart-item').find('.quantity-btn[data-action="decrease"]').click();
    cy.get('#modal-cart-items .cart-item').find('.quantity-controls span').should('contain', '1');
    cy.get('#modal-cart-total').should('contain', '2500.00');
  });

  it('deve remover um item quando a quantidade é diminuída para zero', () => {
    cy.get('#product-grid .product-item:first-child .add-to-cart-btn').click(); // Adiciona 1 notebook
    cy.get('.cart-icon-container').click();
    cy.get('#modal-cart-items .cart-item').should('have.length', 1);
    
    // Diminui a quantidade para 0, o que deve remover o item
    cy.get('#modal-cart-items .cart-item').find('.quantity-btn[data-action="decrease"]').click();
    
    // Verifica se o carrinho está vazio
    cy.get('#modal-cart-items').find('.empty-cart-message').should('be.visible');
    cy.get('#modal-cart-total').should('contain', '0.00');
    cy.get('.cart-item-count').should('contain', '0');
  });

  it('deve remover um item individualmente usando o botão de remover', () => {
    cy.get('#product-grid .product-item:nth-child(1) .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:nth-child(2) .add-to-cart-btn').click();
    cy.get('.cart-item-count').should('contain', '2');
    
    cy.get('.cart-icon-container').click();

    // Remove o segundo item (Mouse)
    cy.get('#modal-cart-items .cart-item:nth-child(2)').find('.remove-btn').click();

    // Verifica se o carrinho agora tem apenas 1 item e o total está correto
    cy.get('#modal-cart-items .cart-item').should('have.length', 1);
    cy.get('#modal-cart-items .cart-item').should('contain', 'Notebook');
    cy.get('#modal-cart-total').should('contain', '2500.00');
    cy.get('.cart-item-count').should('contain', '1');
  });

  it('deve esvaziar o carrinho completamente usando o botão "Esvaziar Carrinho"', () => {
    cy.get('#product-grid .product-item:nth-child(1) .add-to-cart-btn').click();
    cy.get('#product-grid .product-item:nth-child(2) .add-to-cart-btn').click();
    
    cy.get('.cart-icon-container').click();
    
    cy.get('#modal-cart-items .cart-item').should('have.length', 2);
    
    // Clica no botão de esvaziar
    cy.get('#modal-clear-cart-btn').click();
    
    // Verifica se o carrinho está vazio
    cy.get('#modal-cart-items').find('.empty-cart-message').should('be.visible');
    cy.get('#modal-cart-total').should('contain', '0.00');
    cy.get('.cart-item-count').should('contain', '0');
  });

});