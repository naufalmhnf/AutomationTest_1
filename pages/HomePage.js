class HomePage {
    elements = {
        searchInput: () => cy.get('input[data-testid="main-search-input"]'),
        searchButton: () => cy.get('button[data-testid="main-search-button"]'),
        cartIcon: () => cy.get('button[data-testid="main-cart-button"]')
    };

    visit() {
        cy.visit('/');
    }

    searchProduct(query) {
        this.elements.searchInput().type(query);
        this.elements.searchButton().click();
    }
}

export const homePage = new HomePage();
