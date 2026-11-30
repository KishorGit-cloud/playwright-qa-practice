
# Banking Portal - Test Case Repository

## Module: Login

### TC-001: Valid Login
- Requirement ID: REQ-001
- Priority: High
- Type: Positive
- Preconditions: Banking portal is accessible.
- Test Data:
  - Username: testuser
  - Password: Bank123
- Steps:
  1. Open banking portal.
  2. Enter valid username.
  3. Enter valid password.
  4. Click Login.
- Expected Result: Login successful message is displayed.
- Automation: banking-login.spec.ts
- Status: Automated

### TC-002: Invalid Login
- Requirement ID: REQ-001
- Priority: High
- Type: Negative
- Preconditions: Banking portal is accessible.
- Test Data:
  - Username: testuser
  - Password: Wrong123
- Steps:
  1. Open banking portal.
  2. Enter valid username.
  3. Enter invalid password.
  4. Click Login.
- Expected Result: Invalid credentials message is displayed.
- Automation: banking-login.spec.ts
- Status: Automated
