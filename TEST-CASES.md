# ParaBank Test Cases

Actual results below are from the existing full Chromium run. No tests were run while preparing this document.

## Positive Testing

### POS-REG-001 — Register a new user successfully
- **Test Case ID:** POS-REG-001
- **Test Case Title:** `Register a new user successfully`
- **Test Scenario:** Register a user using timestamp-generated names and username, with the other registration fields filled.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill First Name, Last Name, Address, City, State, Zip Code, Phone, SSN, Username, Password, and Confirm Password; submit Register.
- **Expected Result:** A welcome heading for the generated username and `Your account was created` are visible.
- **Actual Result:** Passed in the existing full Chromium run.

### POS-REG-002 — Registration successfully with empty Phone Number
- **Test Case ID:** POS-REG-002
- **Test Case Title:** `Registration successfully with empty Phone Number`
- **Test Scenario:** Register while leaving Phone Number empty.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill the other registration fields, leave Phone Number empty, and submit Register.
- **Expected Result:** `Your account was created successfully. You are now logged in.` and a Log Out link are visible.
- **Actual Result:** Passed in the existing full Chromium run.

### POS-LOGIN-001 — Login with valid credentials successfully
- **Test Case ID:** POS-LOGIN-001
- **Test Case Title:** `Login with valid credentials successfully`
- **Test Scenario:** Register a generated user, log out, then log in with the same credentials.
- **Preconditions:** None explicitly set by the test; it starts by navigating to `/parabank/register.htm`.
- **Test Steps:** Register the generated user and verify the account-created message; log out and verify the URL matches `index.htm`; enter the same username and password and click Log In.
- **Expected Result:** The registration message is visible, logout returns to the homepage, and the logged-in page welcomes the user's full name.
- **Actual Result:** Passed in the existing full Chromium run.

### POS-LOGOUT-001 — Logout successfully
- **Test Case ID:** POS-LOGOUT-001
- **Test Case Title:** `Logout successfully`
- **Test Scenario:** Register a generated user and log out.
- **Preconditions:** None explicitly set by the test; it starts by navigating to `/parabank/register.htm`.
- **Test Steps:** Register the generated user; verify the welcome heading and account-created text; click Log Out.
- **Expected Result:** The URL matches `index.htm` and `Customer Login` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

## Negative Testing

### NEG-LOGIN-001 — Login with invalid password
- **Test Case ID:** NEG-LOGIN-001
- **Test Case Title:** `Login with invalid password`
- **Test Scenario:** Submit username `invalid_user` with password `WrongPass@123`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/index.htm`.
- **Test Steps:** Fill Username and Password with the test values; click Log In.
- **Expected Result:** The `Error` heading is visible and `The username and password could not be verified.` is not visible.
- **Actual Result:** Passed in the existing full Chromium run. The observed page text included `An internal error has occurred and has been logged.`; the standard invalid-credentials message was absent.

### NEG-LOGIN-002 — Login with unregistered username
- **Test Case ID:** NEG-LOGIN-002
- **Test Case Title:** `Login with unregistered username`
- **Test Scenario:** Submit a timestamp-generated `unknown_...` username with password `WrongPass@2026`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/index.htm`.
- **Test Steps:** Fill Username and Password; click Log In.
- **Expected Result:** `An internal error has occurred and has been logged.` is visible and the URL matches `login.htm`.
- **Actual Result:** Passed in the existing full Chromium run; the internal-error message was observed.

### NEG-LOGIN-003 — Login with empty username and password
- **Test Case ID:** NEG-LOGIN-003
- **Test Case Title:** `Login with empty username and password`
- **Test Scenario:** Submit the login form with both fields empty.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/index.htm`.
- **Test Steps:** Leave Username and Password empty; click Log In.
- **Expected Result:** `Please enter a username and password.` is visible, the URL matches `login.htm`, and the page title is `ParaBank | Error`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-LOGIN-004 — Login with empty username
- **Test Case ID:** NEG-LOGIN-004
- **Test Case Title:** `Login with empty username`
- **Test Scenario:** Leave Username empty and fill Password with `QaTest@2026`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/index.htm`.
- **Test Steps:** Fill Password only; click Log In.
- **Expected Result:** `Please enter a username and password.` is visible and the URL matches `login.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-LOGIN-005 — Login with empty password
- **Test Case ID:** NEG-LOGIN-005
- **Test Case Title:** `Login with empty password`
- **Test Scenario:** Fill Username with `john` and leave Password empty.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/index.htm`.
- **Test Steps:** Fill Username only; click Log In.
- **Expected Result:** `Please enter a username and password.` is visible and the URL matches `login.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-001 — Registration fails when First Name is empty
- **Test Case ID:** NEG-REG-001
- **Test Case Title:** `Registration fails when First Name is empty`
- **Test Scenario:** Leave First Name empty and fill the other registration fields, including username `negative_test_user`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill Last Name, Address, City, State, Zip Code, Phone, SSN, Username, Password, and Confirm Password; leave First Name empty; click Register.
- **Expected Result:** `First name is required.` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-002 — Registration fails when passwords do not match
- **Test Case ID:** NEG-REG-002
- **Test Case Title:** `Registration fails when passwords do not match`
- **Test Scenario:** Fill Password with `QaTest@2026` and Confirm Password with `Different@2026`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill the other registration details; enter the mismatched passwords; click Register.
- **Expected Result:** `Passwords did not match.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-003 — Registration fails with an existing username
- **Test Case ID:** NEG-REG-003
- **Test Case Title:** `Registration fails with an existing username`
- **Test Scenario:** Submit otherwise complete registration details using username `john`.
- **Preconditions:** The test uses `john` as the username expected to be already registered; it performs no setup for that account.
- **Test Steps:** Fill the registration fields with the test values and matching passwords; click Register.
- **Expected Result:** `This username already exists.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-004 — Registration should fail when Address is empty
- **Test Case ID:** NEG-REG-004
- **Test Case Title:** `Registration should fail when Address is empty`
- **Test Scenario:** Leave Address empty and fill the other registration fields with timestamp-based data where applicable.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except Address; click Register.
- **Expected Result:** Text matching `/address is required/i` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-005 — Registration should fail when City is empty
- **Test Case ID:** NEG-REG-005
- **Test Case Title:** `Registration should fail when City is empty`
- **Test Scenario:** Leave City empty and fill the other registration fields with timestamp-based data where applicable.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except City; click Register.
- **Expected Result:** Text matching `/city is required/i` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-006 — Registration should fail when State is empty
- **Test Case ID:** NEG-REG-006
- **Test Case Title:** `Registration should fail when State is empty`
- **Test Scenario:** Leave State empty and fill the other registration fields with timestamp-based data where applicable.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except State; click Register.
- **Expected Result:** Text matching `/state is required/i` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-007 — Registration should fail when Zip Code is empty
- **Test Case ID:** NEG-REG-007
- **Test Case Title:** `Registration should fail when Zip Code is empty`
- **Test Scenario:** Leave Zip Code empty and fill the other registration fields with timestamp-based data where applicable.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except Zip Code; click Register.
- **Expected Result:** Text matching `/zip code is required/i` is visible.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-008 — Registration should fail when Last Name is empty
- **Test Case ID:** NEG-REG-008
- **Test Case Title:** `Registration should fail when Last Name is empty`
- **Test Scenario:** Leave Last Name empty and fill the other registration fields with timestamp-based data where applicable.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except Last Name; click Register.
- **Expected Result:** `Last name is required.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-009 — Registration should fail when Confirm Password is empty
- **Test Case ID:** NEG-REG-009
- **Test Case Title:** `Registration should fail when Confirm Password is empty`
- **Test Scenario:** Fill Password with `QaTest@2026` and leave Confirm Password empty.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill the other registration fields and Password; leave Confirm Password empty; click Register.
- **Expected Result:** `Password confirmation is required.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-010 — Registration should fail when Password is empty
- **Test Case ID:** NEG-REG-010
- **Test Case Title:** `Registration should fail when Password is empty`
- **Test Scenario:** Leave Password empty and fill Confirm Password with `QaTest@2026`.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill the other registration fields and Confirm Password; leave Password empty; click Register.
- **Expected Result:** `Password is required.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

### NEG-REG-011 — Registration should fail when Username is empty
- **Test Case ID:** NEG-REG-011
- **Test Case Title:** `Registration should fail when Username is empty`
- **Test Scenario:** Leave Username empty and fill the other registration fields.
- **Preconditions:** None explicitly set by the test; it navigates to `/parabank/register.htm`.
- **Test Steps:** Fill all registration fields except Username; click Register.
- **Expected Result:** `Username is required.` is visible and the URL matches `register.htm`.
- **Actual Result:** Passed in the existing full Chromium run.

## End-to-End Testing

### E2E-001 — Register, Logout and Login with the same user
- **Test Case ID:** E2E-001
- **Test Case Title:** `Register, Logout and Login with the same user`
- **Test Scenario:** Register a generated user, log out, and log in with the same credentials.
- **Preconditions:** None explicitly set by the test; it starts by navigating to `/parabank/register.htm`.
- **Test Steps:** Fill and submit the registration form; verify the welcome heading and account-created text; log out and verify `Customer Login`; enter the same credentials and click Log In.
- **Expected Result:** Registration succeeds, logout displays `Customer Login`, and the final page welcomes the user's full name.
- **Actual Result:** Passed in the existing full Chromium run.
