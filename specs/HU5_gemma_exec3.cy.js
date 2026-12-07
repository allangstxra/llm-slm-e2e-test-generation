```javascript
function generateE2ETestScript() {
  // Assume the following data is provided (replace with your actual data)
  const data = {
    "Tela": "Tela: Produtos | Elemento: ícone/botão do carrinho de compras -> Seletor Cypress: id: shopping_cart_container",
    "Tela": "Tela: Checkout: Complete! | Elemento: cabeçalho de sucesso (Complete-Header) -> Seletor Cypress: Complete-Header: Thank you for your order!",
    "Tela": "Tela: Checkout: Complete! | Elemento: botão voltar para a home (Back Home) -> Seletor Cypress: id: back-to-products",
    "Tela": "Tela: Checkout: Complete! | Elemento: cabeçalho de sucesso (Completed-Header) -> Seletor Cypress: Complete-Header: Thank you for your order!",
    "Tela": "Tela: Checkout: Complete! | Elemento: botão voltar para a home (Back Home) -> Seletor Cypress: id: back-to-products"
  };

  // Create the Cypress test script
  const testScript = `
    // Test case 1:  Login Successful
    //  -  Utilizar o ID do usuário para acessar o produto
    //  -  Usar o campo "Nome" como nome do produto
    //  -  Usar o campo "Ultimo Nome" como último nome do produto
    //  -  Usar o campo "CEP" como CEP do produto
    //  -  Usar o campo "Descrição" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  Usar o campo "Valor" como valor do pedido
    //  -  Usar o campo "Nome do Produto" como nome do produto
    //  -  Usar o campo "Ultimo Nome do Produto" como último nome do produto
    //  -  Usar o campo "CEP do Produto" como CEP do produto
    //  -  Usar o campo "Descrição do Produto" como descrição do produto
    //  -  Usar o campo "Número de pedido" como número de pedido
    //  -  Usar o campo "Status" como status do pedido
    //  -  Usar o campo "Data de validade" como data de validade do pedido
    //  -  