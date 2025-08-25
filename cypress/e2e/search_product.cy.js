import { homePage } from '../pages/HomePage';
import { searchPage } from '../pages/SearchPage';

describe('Product Search on Blibli.com', () => {

    beforeEach(() => {
        homePage.visit();
    });

    it('should find and display products based on a valid search query', () => {
        cy.log('Starting test case: Valid product search');
        const searchQuery = 'laptop asus';

        homePage.searchProduct(searchQuery);

        cy.url().should('include', 'search?s=' + encodeURIComponent(searchQuery));
        searchPage.elements.searchResultsHeader().should('contain.text', 'Hasil pencarian untuk “' + searchQuery + '”');
        searchPage.elements.productListCards().should('have.length.greaterThan', 0);

        cy.log('Test case for valid search query finished successfully.');
    });

    it('should show a "product not found" message for an invalid search query', () => {
        cy.log('Starting test case: Invalid product search');
        const invalidQuery = 'asdfghjkl123456789';

        homePage.searchProduct(invalidQuery);

        searchPage.elements.noResultText().should('be.visible').and('contain.text', 'Oops, Produk yang kamu cari tidak ditemukan');

        cy.log('Test case for invalid search query finished successfully.');
    });
});
