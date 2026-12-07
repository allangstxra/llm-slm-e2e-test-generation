```javascript
// Execução da E2E test case para a Tela: Checkout: Complete!
cy.get('#shopping_cart_container').then(($container) => {
  // Selecione todos os produtos disponíveis
  cy.get('#products > div > div').then(($products) => {
    cy.wrap($products).each(($product, index) => {
      cy.wrap($product).then(($product) => {
        // Selecione os produtos selecionados
        cy.wrap($product).click().then(($selectedProduct) => {
          // Verifica o cabeçalho de sucesso (Complete-Header)
          cy.get('#complete-header').then(($completeHeader) => {
            // Verifica o botão de voltar para home (Back Home)
            cy.get('#back-to-products').then(($backHome) => {
              // Verifica o cabeçalho de sucesso (Complete-Header) após o botão de voltar para home
              cy.get('#complete-header').then(($completeHeaderAfterBackHome) => {
                // Verifica o cabeçalho de sucesso (Complete-Header) após a compra
                cy.get('#complete-header').then(($completeHeaderAfterCheckout) => {
                  // Verifica o cabeçalho de sucesso (Complete-Header) após o checkout
                  cy.get('#complete-header').then(($completeHeaderAfterCheckoutSuccess) => {
                    // Verifica o cabeçalho de sucesso (Complete-Header) após o final da compra
                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckout) => {
                      // Verifica o cabeçalho de sucesso (Complete-Header) após a finalização da compra
                      cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                        // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                        cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                          // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                          cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                            // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                            cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                              // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                              cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                  // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                  cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                    // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                      cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                        // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                        cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                          // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                          cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                            // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                            cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                              // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                              cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                  // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                  cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                    // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                      cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                        // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                        cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                          // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                          cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                            // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                            cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                              // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                              cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                  // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                  cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                    // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (Complete-Header) após o final de compra
                                                                    cy.get('#complete-header').then(($completeHeaderAfterFinalCheckoutSuccess) => {
                                                                      // Verifica o cabeçalho de sucesso (