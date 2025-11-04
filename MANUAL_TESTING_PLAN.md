# Manual Testing Plan

This document outlines the manual testing plan for the Afinidata mobile application. The purpose of this plan is to verify that the application's functionalities work as expected from an end-user's perspective.

## Testing Table Key
- **TC-ID:** Test Case Identifier
- **Description:** A brief description of the test case.
- **Preconditions:** Any conditions that must be met before executing the test.
- **Steps:** The step-by-step instructions to execute the test.
- **Expected Result:** The expected outcome after executing the test.
- **Status:** To be filled in by the tester (e.g., Pass, Fail, Blocked).

---

## 1. User Onboarding & Authentication

| TC-ID  | Description                     | Preconditions                            | Steps                                                                                              | Expected Result                                                                   | Status |
| :----- | :------------------------------ | :--------------------------------------- | :------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- | :----- |
| TC-001 | Verify Introduction Flow        | App is installed for the first time.     | 1. Open the app. <br> 2. Swipe through all introductory screens.                                      | User can navigate through all screens without errors.                             |        |
| TC-002 | Verify Language change | Be in the introductory screens           | 1. Open the app. <br> 2. Navigate to the introductory screens. <br> 3. Change language. | The language of the app is changed correctly.                 |        |
| TC-003 | Verify Initial Setup/Registration | User does not have an account.           | 1. Open the app. <br> 2. Follow the registration process. <br> 3. Fill out all required profile information. | User account is created successfully, and the user is logged in.                  |        |

## 2. Child Management

| TC-ID  | Description                | Preconditions     | Steps                                                                                        | Expected Result                                                              | Status |
| :----- | :------------------------- | :---------------- | :------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :----- |
| TC-004 | Verify Register Child      | User is logged in. | 1. Navigate to the "Register Child" screen. <br> 2. Fill in all required child details. <br> 3. Tap "Save". | The child's profile is created successfully, and a confirmation is shown.      |        |
| TC-005 | Verify Viewing Child Profile | User is logged in. | 1. Navigate to a screen that lists registered children. <br> 2. Select a child to view their profile. | The child's details are displayed correctly.                                 |        |

## 3. Developmental Activities

| TC-ID  | Description                   | Preconditions                                    | Steps                                                                                   | Expected Result                                                          | Status |
| :----- | :---------------------------- | :----------------------------------------------- | :-------------------------------------------------------------------------------------- | :----------------------------------------------------------------------- | :----- |
| TC-006 | Verify Browsing Activities    | User is logged in.                               | 1. Navigate to the "Activities" screen. <br> 2. Scroll through the list of activities.      | A list of activities is displayed without errors.                        |        |
| TC-007 | Verify Saving an Activity     | User is logged in.                               | 1. Find an activity in the list. <br> 2. Tap the "Save" button.           | The activity is successfully added to the "Saved Activities" list.       |        |
| TC-008 | Verify Viewing Saved Activities | User is logged in and has at least one saved activity. | 1. Navigate to the "Saved Activities" screen.                                            | The user can see all their saved activities.                             |        |

## 4. Developmental Diagnosis & Assessment

| TC-ID  | Description                    | Preconditions                                   | Steps                                                                                                             | Expected Result                                                                  | Status |
| :----- | :----------------------------- | :---------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------- | :----- |
| TC-009 | Verify Starting an Assessment  | User is logged in and has a registered child.   | 1. Navigate to the "Diagnosis" section. <br> 2. Select a child and start a new assessment.          | The assessment begins without any issues.              |        |
| TC-010 | Verify Completing an Assessment | User is in the middle of an assessment.          | 1. Answer all questions in the assessment. <br> 2. Submit the assessment.                                          | The assessment results are displayed to the user |        |

## 5. Content & Information

| TC-ID  | Description                   | Preconditions     | Steps                                                                      | Expected Result                                                              | Status |
| :----- | :---------------------------- | :---------------- | :------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :----- |
| TC-011 | Verify Home Screen Content    | User is logged in. | 1. After logging in, observe the home screen.                              | The dashboard loads correctly with all expected sections visible. |        |
| TC-012 | Verify Viewing an Article/Post | User is logged in. | 1. Navigate to the "Posts" or "Articles" section. <br> 2. Tap on an article. | The full article is displayed correctly.                                     |        |

## 6. Offline Functionality

| TC-ID  | Description                           | Preconditions                                           | Steps                                                                                              | Expected Result                                                                                           | Status |
| :----- | :------------------------------------ | :------------------------------------------------------ | :------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :----- |
| TC-013 | Verify Access to Offline Features     | Device is in airplane mode (no internet).               | 1. Open the app. <br> 2. Navigate to a feature designed for offline use (e.g., "Saved Activities").      | The feature loads and functions correctly without an internet connection.                               |        |
| TC-014 | Verify Behavior of Online-Only Features | Device is in airplane mode (no internet).               | 1. Open the app. <br> 2. Navigate to a feature that requires internet (e.g., browsing new articles). | The app displays a user-friendly message indicating that an internet connection is needed.                |        |
