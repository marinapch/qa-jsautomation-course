Feature: Search with the input field on www.epam.com

  Scenario Outline: Navigation through search results
    Given I am on the home page
    When I open the search
    Then the search input field should be displayed
    When I enter a search "<query>"
    Then the search results should be displayed
    When I navigate to one of the results
    Then the selected result page should be opened

    Examples:
      | query              |
      | automation testing |
      | software testing   |
      | manual testing     |   

  Scenario: Return to the home page from search result
    Given I am on an opened search result page
    When I click the logo
    Then I should be redirected to the home page