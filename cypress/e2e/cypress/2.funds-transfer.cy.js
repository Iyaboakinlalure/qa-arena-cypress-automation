const Login = () => {
  cy.session("qa-arena-user", () => {
    cy.env(["email", "password"]).then(({ email, password }) => {
      cy.visit("https://qaarena.online/login");
      cy.get('[data-cy="login-email-input"]').type(email);
      cy.get('[data-cy="login-password-input"]').type(password, { log: false });
      cy.get('[data-cy="login-submit-button"]').click();
      cy.get('[data-cy="dashboard-page"]').should("be.visible");
    });
  });
};

const selectBeneficiary = (name) => {
  cy.contains('[data-cy="transfer-beneficiary-select"] option', name).invoke("val").then((value) => {
  cy.get('[data-cy="transfer-beneficiary-select"]').select(value).should("have.value", value);
    });
};

describe("Funds Transfer", () => {
  beforeEach(() => {
  Login();
  cy.visit("https://qaarena.online/arena/simulator/transfer");
});

  it("should access the funds transfer page", () => {
    cy.get('[data-cy="transfer-nav-dashboard"]').should("be.visible");
  });

  it("send money icon page should be accessible once click", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    cy.contains("Select Beneficiary").should("be.visible");
  });

  it("should display a list of beneficiaries when the dropdown is clicked", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    cy.get('[data-cy="transfer-beneficiary-select"]')
      .find("option")
      .should("have.length.greaterThan", 1);
    cy.contains("option", "John Doe").should("exist");
  });

  it("can select a beneficiary from the drop down list", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    selectBeneficiary("Jane Smith");
    selectBeneficiary("Bob Johnson");
  });

  it("cannot proceed with a transfer without selecting a beneficiary", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    cy.get('[data-cy="transfer-amount-input"]').type("100");
    cy.get('[data-cy="transfer-description-label"]').type("gift");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.get('[data-cy="transfer-beneficiary-select"]:invalid').should("exist");
  });

  it("cannot transfer an amount above their wallet balance", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    cy.get('[data-cy="transfer-amount-input"]').type("100001");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.contains("Insufficient Funds").should("be.visible");
  });
   it("cannot transfer a negative decimal amount", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    cy.get('[data-cy="transfer-amount-input"]').type("-50.75");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.contains("Enter the OTP sent to your registered mobile number").should("not.exist");
  });
  it("Cancel icon should be clickable and redirect the user back to the funds transfer page", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("Jane Smith");
    cy.get('[data-cy="transfer-amount-input"]').type("500");
    cy.get('[data-cy="transfer-description-label"]').type("gift");
    cy.get('[data-cy="transfer-form-cancel"]').click();
    cy.url().should("include", "/arena/simulator/transfer");
  });

  it("can proceed to transaction verification with valid transfer details", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    cy.get('[data-cy="transfer-amount-input"]').type("2500.5");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.contains("Enter the OTP sent to your registered mobile number").should("be.visible");
  });

  it("Transfer transaction should be unsuccessful with an invalid OTP", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    cy.get('[data-cy="transfer-amount-input"]').type("2500.5");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.get('[data-cy="transfer-otp-input"]').type("123455");
    cy.get('[data-cy="transfer-otp-verify"]').click();
    cy.contains("Transfer Successful").should("not.exist");
  });

  it("Transfer transaction should be successful when the user inputs a valid OTP", () => {
    cy.get('[data-cy="transfer-nav-transfer"]').click();
    selectBeneficiary("John Doe");
    cy.get('[data-cy="transfer-amount-input"]').type("367.89");
    cy.get('[data-cy="transfer-form-submit"]').click();
    cy.get('[data-cy="transfer-otp-input"]').type("123456");
    cy.get('[data-cy="transfer-otp-verify"]').click();
    cy.contains("Transfer Successful").should("be.visible");
  });
});