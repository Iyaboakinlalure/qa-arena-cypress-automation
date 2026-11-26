# QA Arena – Cypress Automation Project

## Project Overview

This project focuses on automating functional test scenarios on the QA Arena web application using Cypress and JavaScript.

The objective is to validate key application functionalities, verify expected system behaviour, identify defects, and document test execution results.

The project covers authentication, funds transfer, and beneficiary management functionalities.

## Project Objectives

- Automate selected functional test scenarios.
- Validate positive and negative user flows.
- Verify application responses to different user inputs.
- Identify and document unexpected application behaviour.
- Improve test coverage through reusable and maintainable automation scripts.

## Tools and Technologies

| Tool / Technology | Purpose |
|---|---|
| Cypress | End-to-end test automation |
| JavaScript | Writing automated test scripts |
| Node.js | JavaScript runtime environment |
| npm | Dependency management and test execution |
| Visual Studio Code | Code editor |
| Git | Version control |
| GitHub | Source code repository and project hosting |
| Cypress Spec Reporter | Test execution reporting |

## Project Structure

```text
qa-arena-cypress-automation/
│
├── cypress/
│   ├── e2e/
│   │   ├── cypress/
│   │   │   ├── 1.authentication.cy.js
│   │   │   ├── 2.funds-transfer.cy.js
│   │   │   └── 3.beneficiary-management.cy.js
│   │   │
│   │   └── features/
│   │
│   ├── fixtures/
│   └── support/
│
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Scope and Scenarios

The project covers functional testing of three major application areas:

### 1. Authentication

- Validate user login functionality.
- Verify application responses to valid and invalid login inputs.
- Confirm successful navigation after authentication.

### 2. Funds Transfer

- Validate the funds transfer workflow.
- Verify transaction amount inputs.
- Test transfer attempts involving amounts above the available wallet balance.
- Validate the transaction verification stage.
- Check application responses to invalid transaction inputs.

### 3. Beneficiary Management

- Validate beneficiary management functionality.
- Verify the relevant user interactions and application responses.

The test scenarios include both positive and negative test cases to assess expected application behaviour under different conditions.

## Installation and Test Execution

### Prerequisites

Ensure the following are installed on your machine:

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Iyaboakinlalure/qa-arena-cypress-automation.git
```

### Navigate to the Project Directory

```bash
cd qa-arena-cypress-automation
```

### Install Dependencies

```bash
npm install
```

### Run Automated Tests

To execute the automated tests in headless mode:

```bash
npm test
```

The test execution results are displayed in the terminal using the Cypress Spec Reporter.

## Defect Identification

During functional testing, unexpected application behaviours were identified in the funds transfer workflow.

### Defect 1: Transfer Amount Exceeding Available Wallet Balance

Scenario: Attempting to initiate a funds transfer with an amount exceeding the available wallet balance.

Test Data: $100001

Expected Result: The application should prevent the user from proceeding and display an appropriate insufficient funds validation message.

Actual Result: The application allowed the transaction to proceed to OTP verification and subsequently displayed a successful transfer confirmation.

Status: Identified during testing.

### Defect 2: Acceptance of a Negative Transfer Amount

Scenario: Attempting to initiate a funds transfer using a negative amount.

Test Data: -50.75

Expected Result: The application should reject the negative amount and display an appropriate validation message without proceeding to OTP verification.

Actual Result: The application displayed the OTP verification prompt despite the negative transfer amount.

Status: Identified during testing.

These findings highlight the importance of negative testing, input validation, and enforcing business rules in financial transactions.

## Test Execution Results

Automated test execution is performed using Cypress in headless mode.

The Cypress Spec Reporter provides execution feedback, including test cases passed, failed, and pending.

Test execution is used to validate application functionality, identify unexpected behaviour, and assess whether the application meets the expected requirements.

Some test scenarios have exposed application defects, particularly in funds transfer validation.

## Author
Iyabo Akinlalure
Aspiring QA Automation Engineer

GitHub: [Iyaboakinlalure](https://github.com/Iyaboakinlalure)