Feature: Verify the Green Kart Home page

  @AbirTest
  Scenario: Navigate to Green Kart Home page
    Given User navigates to Green Kart Home Page
    Then User verifies "GREENKART" logo
    And Add "Brocolli" Vegetable of 2 quantity
    Then User clicks on Add To Cart button for Vegetable "Brocolli"
    And Add "Brinjal" Vegetable of 3 quantity
    Then User clicks on Add To Cart button for Vegetable "Brinjal"
    And Add "Almonds" Vegetable of 5 quantity
    Then User clicks on Add To Cart button for Vegetable "Almonds"
    And User proceeds to Checkout
    Then Verify Invalid Code 123 is Applied
    And Verify Invalid Message "Invalid code ..!"
    And Verify the Total Amount 1345
    Then Click on Place Order button
    And User Selects Country "India"
    And User clicls on Proceed button
    Then User Validates message "Thank you, your order has been placed successfully You'll be redirected to Home page shortly!!"
