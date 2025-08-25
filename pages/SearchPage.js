class SearchPage {
    elements = {
        searchResultsHeader: () => cy.get('[data-testid="search-results-heading"]'),
        noResultText: () => cy.get('[data-testid="no-result-text"]'),
        productListCards: () => cy.get('[data-testid="product-list-card"]')
    };
}

export const searchPage = new SearchPage();
