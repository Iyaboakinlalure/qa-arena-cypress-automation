Feature: Beneficiaries Icon

Scenario: Beneficiaries should be displayed once the user clicks the beneficiaries icon on the funds transfer page
    Given I am on the funds transfer page
    When I click the beneficiaries icon
    Then I should see a list of beneficiaries displayed

Scenario: A beneficiary's details should be deleted once the delete icon is clicked
    Given I am on the funds transfer page
    And I click on the beneficiaries icon
    When I click on the delete icon beside a beneficiary's name
    Then The beneficiary should be deleted

Scenario: Adding a beneficiary
     Given I am on the beneficiaries page
     When I click the add beneficiary icon
     Then I should be redirected to add the new beneficary's information