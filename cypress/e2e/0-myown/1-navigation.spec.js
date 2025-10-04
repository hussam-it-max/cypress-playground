<reference types="cypress" />;

describe("Navigation", () => {
  it("Can go to the details page and back", () => {
    // 1. Visit homepage
    cy.visit("https://hyf-react-w2-example.netlify.app/");

    // 2. Check there are 20 products
    cy.get('[data-testid="product-link"]').should("have.length", 20);

    // 3. Click first product
    cy.get('[data-testid="product-link"]').first().click();

    // 4. Verify details page
    cy.get('[data-testid="product-details-page"]').should("be.visible");

    // 5. Go back
    cy.go("back");

    // 6. Verify products page again
    cy.get('[data-testid="products-page"]').should("be.visible");
  });
});
