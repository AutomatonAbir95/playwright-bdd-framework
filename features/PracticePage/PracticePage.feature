Feature: Practice Page Feature

  @AbirTest
  Scenario: Practice Webpage Actions
    Given User navigates to Practice Webpage
    And User switches to New window and then back to Old window
    And User switches to New tab and then back to Old tab
    And User Confirms an "Alert" button with text "TestAbir"
    And User Dismiss an "Confirm" button with text "TestAbir"
    And User performs a mouse hover action on "Mouse Hover" button
    Then User selects a suggested country "Holy See (Vatican City State)"
    Then User Selects "Option2"
    And User checks multiple options
    And User checks a radio button "Radio3"
    And User switches to an iframe
