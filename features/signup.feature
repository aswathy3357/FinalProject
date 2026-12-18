Feature: Sign up Scenarios

Background:
    Given user is navigated to the Demoblaze Website for sign up

Scenario Outline: Signup with new username and new password
    When sign up with new "<username>" and new "<password>"
    Then verify sign up is successful

    Examples:
        |username|password|
        |Darshan3|123|

Scenario Outline: Signup window closed
    When sign up window with new "<username>" and new "<password>" is closed
    Then verify sign up is terminated

    Examples:
        |username|password|
        |Darshan123|123|

