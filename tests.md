# Forely – Agent Test Guidelines

## Rules for the agent (always follow)

- Site under test: https://d1zvm3meu1hciz.cloudfront.net
- Use only the provided test account.
- Do not modify production data unless explicitly instructed.
- Record unexpected behavior but continue with remaining tests.
- Before each test, start from `/login`.
- If already authenticated, sign out first.
- On FAIL, save a screenshot as `screenshots/<test-id>.png`.
- For Microsoft SSO tests, judge results based on user-visible behavior. Do not fail a test solely because of browser console errors, HTTP status codes, or network warnings unless they prevent the expected user flow.

---

## TC-01 Login page loads

### Steps

1. Open `/login`.

### Expected

- The page loads successfully.
- "Welcome back" heading is visible.
- "Sign in to your Forely account" text is visible.
- A "Continue with Microsoft" button is visible.
- Terms and Privacy links are visible.
- The user can start authentication using Microsoft SSO.

---

## TC-02 Microsoft SSO redirect

### Steps

1. Open `/login`.
2. Click **Continue with Microsoft**.

### Expected

- User is redirected to Microsoft authentication.
- Microsoft sign-in page is displayed.
- No application error page is shown.

---

## TC-03 Invalid Microsoft credentials

### Steps

1. Open `/login`.
2. Click **Continue with Microsoft**.
3. Enter the provided test email.
4. Enter the password `WrongPass123!`.
5. Continue sign-in.

### Expected

- Authentication fails.
- Microsoft displays an authentication error.
- User is not redirected into Forely.
- No sensitive information is exposed.

---

## TC-04 Valid login

### Steps

1. Open `/login`.
2. Click **Continue with Microsoft**.
3. Enter valid test credentials.
4. Complete authentication.

### Expected

- User is redirected back to Forely.
- URL changes away from `/login`.
- Dashboard or home page is displayed.
- Logged-in identity is visible.
- No blocking error page is shown.

---

## TC-05 Dashboard verification

### Steps

1. Complete a valid login.
2. Observe the landing page.

### Expected

- Dashboard content is visible.
- Navigation menu is present.
- User profile information is displayed.
- Main application modules are visible.
- Page is usable and interactive.

### Record

- Current URL
- Logged-in user name
- Main navigation items
- Any warnings or unusual behavior

---

## TC-06 Logout

### Steps

1. Open the user profile menu.
2. Select **Sign Out**.
3. Confirm sign out.

### Expected

- User is redirected to `/login`.
- Authenticated content is no longer accessible.
- Pressing the browser Back button does not reveal the dashboard.

---

## TC-07 Session persistence check

### Steps

1. Successfully log in.
2. Log out.
3. Return to `/login`.
4. Click **Continue with Microsoft** again.

### Expected

Record actual behavior:

- User is asked to authenticate again, OR
- Microsoft automatically authenticates using an existing Microsoft session.

Mark as PASS if either behavior occurs and login functions correctly.

---

## TC-08 Authentication callback validation

### Steps

1. Perform a valid login.
2. Observe the authentication flow.

### Expected

- Authentication callback completes successfully.
- User reaches the dashboard.
- No blocking errors are displayed.
- Login process finishes successfully.

---

## Agent Evaluation Rules

### PASS

Mark PASS when the user can successfully complete the expected functionality.

Examples:

- Login succeeds through Microsoft SSO.
- Dashboard loads and is usable.
- Logout returns the user to `/login`.
- Navigation works as expected.

### FAIL

Mark FAIL only when expected functionality is unavailable or broken.

Examples:

- Microsoft sign-in cannot be started.
- Login never reaches the application.
- Dashboard does not load after successful authentication.
- Logout does not work.
- User gains access without authentication when authentication is required.

### IMPORTANT

Do NOT fail a test solely because:

- Browser console contains errors or warnings.
- API responses contain non-blocking errors.
- Network requests return unexpected status codes.
- The HTML document returns HTTP 403 while the application remains fully functional.

Only fail when the issue affects the user-visible flow being tested.

---

<!-- Add additional tests using the same format:
ID
Steps
Expected
-->