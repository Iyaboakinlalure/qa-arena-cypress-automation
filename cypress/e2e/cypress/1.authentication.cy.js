const Login = () => {
  cy.session("user", () => {
    cy.env(["email", "password"]).then(({ email, password }) => {
      cy.visit("https://qaarena.online/login");
      cy.get('[data-cy="login-email-input"]').type(email);
      cy.get('[data-cy="login-password-input"]').type(password, { log: false });
      cy.get('[data-cy="login-submit-button"]').click();
      cy.url().should("include", "/dashboard");
    });
  });
};

describe("QA Arena Dashboard", () => {

 it("should display the dashboard", () => {
  Login();
  cy.visit("https://qaarena.online/dashboard");
  cy.url().should("include", "/dashboard");
  cy.get('[data-cy="dashboard-title"]').should("be.visible").and("contain.text", "Dashboard");
});
});
describe("Incorrect Email", () => {

  it("should not login with wrong email", () => {
    cy.env(["wrongemail", "password"]).then(({ wrongemail, password }) => {
    cy.visit("https://qaarena.online/login");
    cy.get('[data-cy="login-email-input"]').type(wrongemail);
    cy.get('[data-cy="login-password-input"]').type(password, { log: false });
    cy.get('[data-cy="login-submit-button"]').click();
    cy.url().should("include", "/login");
});
});
});

describe ("Incorrect Password", () => {

  it("should not login with wrong password", () => {
    cy.env(["email", "wrongpassword"]).then(({email, wrongpassword}) => {
    cy.visit("https://qaarena.online/login");
    cy.get('[data-cy="login-email-input"]').type(email);
    cy.get('[data-cy="login-password-input"]').type(wrongpassword, { log: false });
    cy.get('[data-cy="login-submit-button"]').click();
    cy.url().should("include", "/login");
    });
  });
  });

  describe ("Empty Email and Password Field", () => {

    it("should not login with an empty email and password field", () => {
      cy.visit("https://qaarena.online/login");
      cy.get('[data-cy="login-submit-button"]').click();
      cy.url().should("include", "/login");
    });
  });

  describe ("Empty Email Field and Correct Password Input", () => {

    it("should not login with an empty email field", () => {
      cy.env(["password"]).then(({password}) => {
        cy.visit("https://qaarena.online/login");
        cy.get('[data-cy="login-password-input"]').type(password, { log: false });
        cy.get('[data-cy="login-submit-button"]').click();
        cy.url().should("include", "/login");
      });
    });
  });

  describe ("Correct Email Input and Empty Password Field", () => {

    it("should not login with an empty password field", () => {
    cy.env(["email"]).then(({email}) => {
      cy.visit("https://qaarena.online/login");
      cy.get('[data-cy="login-email-input"]').type(email);
      cy.get('[data-cy="login-submit-button"]').click();
      cy.url().should("include", "/login");
    });
    });
  });

