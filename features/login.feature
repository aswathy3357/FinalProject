Feature: Login Scenarios

Background:
    Given user is navigated to the Demoblaze Website for log in

Scenario Outline: Login with valid username and valid password
    When login with valid "<username>" and valid "<password>"
    Then verify logged in with welcome text

    Examples:
        |username|password|
        |aswathyp|123|

Scenario Outline: Login with invalid username and valid password
    When login with invalid "<username>" and valid "<password>"
    Then verify invalid username error message is displayed

    Examples:
        |username|password|
        |aswathyhguy|123|

Scenario Outline: Login with valid username and invalid password
    When login with valid "<username>" and invalid "<password>"
    Then verify wrong password error message is displayed

    Examples:
        |username|password|
        |aswathyp|8787|

Scenario Outline: Login with invalid username and invalid password
    When login with invalid "<username>" and invalid "<password>"
    Then verify invalid username error message1 is displayed

    Examples:
        |username|password|
        |aswathyhguy|8787|

Scenario Outline: Logout from Demoblaze site
    When login with valid "<username>" and valid "<password>" and logout
    Then verify user is logged out from the Demoblaze site

    Examples:
        |username|password|
        |aswathyp|123|