# ShopSphere – Login Module Requirement Document

**Module:** User Authentication – Login  
**Project:** ShopSphere E-commerce Application  
**Document Version:** 1.0  
**Prepared By:** Business Analyst (BA)  
**Status:** Proposed Requirement Baseline

---

## 1. User Story

**US-LOGIN-001: User Login**

As a registered ShopSphere user,  
I want to log in using my registered email address and password,  
So that I can securely access my account and use the application.

## 2. Business Objective

- Allow registered users to access their accounts.
- Prevent unauthorized users from accessing protected pages.
- Authenticate users using valid credentials.
- Maintain the user's authenticated session using JWT.

## 3. Functional Requirements

**FR-LOGIN-001 – Login Fields**

The Login page must contain:
- Email Address
- Password
- Login button
- Signup link

**FR-LOGIN-002 – Successful Login**

- User must enter a registered email address and its corresponding password.
- Application must validate the credentials through the Login API.
- API endpoint: `POST /api/auth/login`
- For valid credentials, the application must authenticate the user.
- The API must return a JWT token.
- The application must store and use the token for authenticated requests.
- User must be redirected to the Collection page after successful login.

**FR-LOGIN-003 – Invalid Credentials**

- If the email or password is incorrect, login must fail.
- Application must display an appropriate error message.
- User must remain on the Login page.

**FR-LOGIN-004 – Empty Fields**

- Email and password are mandatory.
- Application must not submit the login request when required fields are empty.
- Appropriate validation messages must be displayed.

**FR-LOGIN-005 – Protected Routes**

- Users who are not authenticated must not access protected pages.
- Application must verify JWT authentication for protected API requests.
- Unauthorized users must be redirected to the Login page.

**FR-LOGIN-006 – Navigation**

- Signup link must navigate the user to the Signup page.

## 4. Acceptance Criteria

| ID | Acceptance Criteria |
|---|---|
| AC-LOGIN-001 | User can log in with valid registered credentials. |
| AC-LOGIN-002 | Successful login returns a JWT token. |
| AC-LOGIN-003 | User is redirected to the Collection page after successful login. |
| AC-LOGIN-004 | Invalid credentials must not allow login. |
| AC-LOGIN-005 | Appropriate error message must be displayed for invalid credentials. |
| AC-LOGIN-006 | Login must not proceed when email is empty. |
| AC-LOGIN-007 | Login must not proceed when password is empty. |
| AC-LOGIN-008 | Login must not proceed when both fields are empty. |
| AC-LOGIN-009 | Unauthenticated users must not access protected pages. |
| AC-LOGIN-010 | Authenticated API requests must use the JWT token. |
| AC-LOGIN-011 | Signup link must navigate to the Signup page. |

## 5. API Requirements

| Detail | Requirement |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/login` |
| Authentication | Not required |
| Request | Email and password |
| Success | JWT token returned |
| Failure | Authentication error response |

## 6. Non-Functional Requirements

- Password must not be displayed as plain text by default.
- Login process should provide appropriate feedback.
- Authentication must be handled securely.
- Login page should work on supported desktop and mobile browsers.

## 7. Out of Scope

The following features are not included in this Login requirement:

- Forgot Password
- Password Reset
- Social Media Login
- Multi-Factor Authentication
- Account Lockout

## 8. QA Scope

QA Engineer is responsible for:

1. Requirement analysis.
2. Test scenario identification.
3. Test case preparation.
4. Manual testing.
5. Bug reporting in Jira.
6. Retesting fixed defects.
7. Playwright automation.
8. Automation execution and reporting.

## 9. Requirement Clarifications

The following details need confirmation before finalizing detailed test cases:

- Exact error message for invalid credentials.
- Exact validation messages for empty fields.
- Email format validation behaviour.
- Password case-sensitivity.
- Behaviour when JWT expires.
- Whether the user should remain logged in after refreshing the browser.

##	10.Requirement clarification	BA Decision
1	Invalid credentials message	Invalid credentials
2	Empty fields	Email and password are required
3	Email format	Valid email format mandatory. Invalid format-na validation message display aaganum.
4	Password case-sensitivity	Password is case-sensitive.
5	JWT expiry	Expired token-na protected access deny pannanum; user login again pannanum.
6	Browser refresh	Valid JWT irundha user logged in state-la remain aaganum.

### Login Form Validation Timing

1. When the user submits the login form by clicking the Login button, the application must validate the entered email and password.
2. If the email or password is missing or invalid, the appropriate validation error message must be displayed after clicking the Login button.
3. Validation messages must be displayed clearly to the user.
4. The application must not proceed with login when the required input validation fails.    


**End of Document**