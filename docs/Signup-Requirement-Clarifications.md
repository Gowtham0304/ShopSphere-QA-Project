# ShopSphere – Signup Requirements

## 1. Successful Registration

- User must be able to register with a valid name, email address and password.
- After successful registration, the application must automatically authenticate the user.
- The user must be redirected to the Collection page (`/`).
- The Logout option must be displayed after successful registration.

## 2. Registration Validation

- Name, email and password are mandatory.
- Email must be in a valid format.
- Password must contain at least 6 characters.
- Invalid registration details must not create an account.
- Appropriate validation feedback must be displayed.

## 3. Authentication Behaviour

- Successful registration automatically logs in the user.
- Manual login is not required immediately after registration.
- Authenticated users can access protected pages.
- Users must be able to log out.

## 4. Requirement Change History

| Version | Change |
|---|---|
| 1.0 | Original requirement: redirect to Login; manual login required. |
| 2.0 | Updated requirement: automatic login and redirect to Collection after successful registration. |

**Updated Version:** 2.0

**Reason:** Approved project requirement change to align with the selected application behaviour.