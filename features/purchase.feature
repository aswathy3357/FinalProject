Feature: Purchase Scenarios

Background:
    Given user is navigated to the Demoblaze Website for purchase

Scenario Outline: User adds a product to the cart
    When login with valid "<username>" and valid "<password>" and add a "<product>" to cart
    Then verify the right product page is opened

    Examples:
        |username|password|product|
        |aswathyp|123|HTC One M9|

Scenario Outline: User purchases a phone
    When login with valid "<username>" and valid "<password>" and add a phone "<product>" to cart
    Then complete the phone purchase from the cart with "<customername>","<country>","<city>","<card>","<month>","<year>"

    Examples:
        |username|password|product|customername|country|city|card|month|year|
        |aswathyp|123|Nokia lumia 1520|Aswathy|India|Cochin|345487610987|December|2026|

Scenario Outline: User purchases a monitor
    When login with valid "<username>" and valid "<password>" and add a monitor "<product>" to cart
    Then complete the monitor purchase from the cart with "<customername>","<country>","<city>","<card>","<month>","<year>"

    Examples:
        |username|password|product|customername|country|city|card|month|year|
        |aswathyp|123|Apple monitor 24|Aswathy|India|Cochin|345487610987|December|2026|