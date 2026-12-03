
describe("Portfolio Website E2E Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("displays the portfolio navigation", () => {
    cy.contains("a", "Home").should("be.visible");
    cy.contains("a", "About Me").should("be.visible");
    cy.contains("a", "Projects").should("be.visible");
    cy.contains("a", "Education").should("be.visible");
    cy.contains("a", "Services").should("be.visible");
    cy.contains("a", "Contact").should("be.visible");
  });

  it("navigates to the About Me page", () => {
    cy.contains("a", "About Me").click();
    cy.url().should("include", "#/about");
  });
});
