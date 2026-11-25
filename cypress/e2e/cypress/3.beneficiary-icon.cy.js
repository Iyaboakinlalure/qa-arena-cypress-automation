const Login = () => {
  cy.env(["email", "password"]).then(({ email, password }) => {
    cy.visit("https://qaarena.online/login");
    cy.get('[data-cy="login-email-input"]').type(email);
    cy.get('[data-cy="login-password-input"]').type(password, { log: false });
    cy.get('[data-cy="login-submit-button"]').click();
    cy.url().should("include", "/dashboard");
  });
};


describe("Saved beneficiaries", () => {
  beforeEach(() => {
    Login();

    cy.url().should("include", "/dashboard");
    cy.get('[data-cy="automation-arena-cta"]').click();
    cy.get('[data-cy="arena-feature-description-4"]').click();
    cy.visit("https://qaarena.online/arena");
    cy.get('[data-cy="arena-feature-description-4"]').click();
    cy.visit("https://qaarena.online/arena/simulator/transfer");
  });

  it("should display saved beneficiaries", () => {
    cy.get('[data-cy="transfer-nav-beneficiaries"]').click();
    cy.contains("Saved Beneficiaries").should("be.visible");
  });

  it("should delete beneficiary once delete icon is clicked", () => {
    cy.get('[data-cy="transfer-nav-beneficiaries"]').click();
    cy.get('[data-cy="transfer-beneficiary-delete-3"]').click();
    cy.contains("Bob Johnson").should("not.exist")
  });

  it("should add a beneficiary once add beneficiary icon is clicked", () => {
    cy.get('[data-cy="transfer-nav-beneficiaries"]').click();
    cy.get('[data-cy="transfer-add-beneficiary-button"]').click();
    cy.get('[data-cy="transfer-ben-name-input"]').type("Mary Ann");
    cy.get('[data-cy="transfer-ben-account-input"]').type("22222222");
    cy.get('[data-cy="transfer-ben-bank-input"]').type("KKB Bank");
    cy.get('[data-cy="transfer-ben-submit"]').click();
    cy.contains("Mary Ann").should("be.visible");
  });
});
