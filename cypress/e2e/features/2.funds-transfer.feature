Feature: Funds Transfer

Scenario: User can access the funds transfer page
  Given I am on the QA Arena dashboard page
  When I click the Launch Arena button
  Then I should be redirected to the simulators page
  When I click the Funds Transfer button
  Then I should be redirected to the funds transfer page

Scenario: Send money icon should be clickable and redirect to the send money page
    Given I am on the funds transfer page
    When I click the send money icon
    Then I should be redirected to the send money page

Scenario: Select beneficiary icon should be clickable and a drop down should be displayed with a list of beneficiaries
    Given I am on the send money page
    When I click the select beneficiary icon
    Then I should see a drop down with a list of beneficiaries

Scenario: User can select a beneficiary from the drop down list
    Given I am on the send money page
    When I click the select beneficiary icon
    And I select a beneficiary from the drop down list
    Then the selected beneficiary should be displayed in the select beneficiary field

Scenario: User cannot proceed with a transfer without selecting a beneficiary
  Given I am on the send money page
  And I have entered a valid transfer amount
  And I have not selected a beneficiary
  When I click the send button
  Then I should see an error message indicating that a beneficiary must be selected

Scenario: User cannot transfer an amount above their wallet balance
  Given I am on the send money page
  And my wallet balance is 10000
  When I enter an amount of 15000
  And I click the send button
  Then I should see an error message indicating insufficient funds

Scenario: User cannot transfer an amount lesser than 0
 Given I am on the send money page
  And my wallet balance is 10000
  When I enter an amount of -50.75
  And I click the send button
  Then I should see an error message indicating invalid amount

Scenario: Cancel icon should be clickable and redirect the user back to the funds transfer page
    Given I am on the send money page
    When I click the cancel icon
    Then I should be redirected back to the funds transfer page

Scenario: User can proceed to transaction verification with valid transfer details
  Given I am on the send money page
  And I have selected a beneficiary
  When I enter a valid amount within my wallet balance
  And I click the send button
  Then I should be redirected to the verify transaction page

Scenario: Transfer transaction should be unsuccessful with an invalid OTP
  Given I am on the verify transaction page
  When I enter an invalid OTP
  And I click the Verify and Transfer button
  Then I should see an error message indicating that the OTP entered is invalid
  And the transaction should not be completed

Scenario: Transfer transaction should be successful when the user inputs a valid OTP
    Given I am on the verify transaction page
    When I input a valid OTP
    And I click the verify and transfer button
    Then I should be redirected to the transaction successful page
