Feature: Login to QA Arena

  Scenario: User successfully logs in with valid credentials
    Given I am on the QA Arena login page
    When I enter valid username and password
    And I click the login button
    Then I should be redirected to the dashboard page

  Scenario: User cannot login successfully with invalid email address
    Given I am on the QA Arena login page
    When I enter an invalid email address and a correct password
    And I click the login button
    Then I should see an error message indicating invalid login details

    Scenario: User cannot login successfully with invalid password
    Given I am on the QA Arena login page
    When I enter a valid email address and an incorrect password
    And I click the login button
    Then I should see an error message indicating invalid login details

Scenario: User cannot login successfully with empty email and password fields
    Given I am on the QA Arena login page
    When I leave the email and password fields empty
    And I click the login button
    Then submit button should be disabled and I should see an error message indicating that the fields cannot be empty

    Scenario: User cannot login successfully with empty email field
    Given I am on the QA Arena login page
    When I leave the email field empty and enter a valid password
    And I click the login button
    Then submit button should be disabled and I should see an error message indicating that the email field cannot be empty

    Scenario: User cannot login successfully with empty password field
    Given I am on the QA Arena login page
    When I enter a valid email address and leave the password field empty
    And I click the login button
    Then submit button should be disabled and I should see an error message indicating that the password field cannot be empty

