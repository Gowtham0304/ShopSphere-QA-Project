import { expect, test, type Page } from '@playwright/test';
import LoginPage from '../pages/LoginPage';

const registeredPassword = 'Test@123';

async function createRegisteredUser(
  page: Page,
  password = registeredPassword,
): Promise<{ email: string; password: string }> {
  const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const email = `qa.login.${uniqueId}@example.com`;
  const response = await page.request.post('/api/auth/signup', {
    data: {
      name: `Login QA ${uniqueId}`,
      email,
      password,
    },
  });

  expect(response.status()).toBe(201);
  return { email, password };
}

async function submitWithoutLoginRequest(
  page: Page,
  loginPage: LoginPage,
): Promise<void> {
  const noLoginRequest = expect(
    page.waitForRequest(
      (request) =>
        request.url().includes('/api/auth/login') &&
        request.method() === 'POST',
      { timeout: 750 },
    ),
  ).rejects.toThrow(/Timeout/);

  await loginPage.submit();
  await noLoginRequest;
}

test.describe('Login functionality', () => {
  test('TC-LGN-001 - Verify Login page fields and controls', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled();
    await expect(loginPage.signupLink).toBeVisible();
    await expect(loginPage.signupLink).toHaveAttribute('href', '/signup');
  });

  test('TC-LGN-002 - Successful login with valid registered credentials', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, user.password);
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(/\/$/);
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('token')))
      .toBeTruthy();
  });

  test('TC-LGN-003 - Verify JWT is stored and used for authenticated requests', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, user.password);
    const loginResponse = await loginPage.submitAndWaitForResponse();
    expect(loginResponse.status()).toBe(200);

    const token = await page.evaluate(() => localStorage.getItem('token'));
    expect(token).toBeTruthy();

    const ordersRequestPromise = page.waitForRequest(
      (request) =>
        request.url().includes('/api/orders') &&
        request.method() === 'GET',
    );
    await page.goto('/orders');
    const ordersRequest = await ordersRequestPromise;

    expect(ordersRequest.headers().authorization).toBe(`Bearer ${token}`);
  });

  test('TC-LGN-004 - Verify redirection after successful login', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, user.password);
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(/\/$/);
  });

  test('TC-LGN-005 - Verify login fails for an unregistered email', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillForm('unknown@example.com', 'AnyPassword123');
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(401);
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-006 - Verify login fails for a wrong password', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, 'WrongPassword123');
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(401);
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-007 - Verify displayed invalid-credentials feedback', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillForm('unknown@example.com', 'AnyPassword123');
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(401);
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-008 - Verify email is mandatory', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillPassword(registeredPassword);
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getEmailValidity('valueMissing')).toBe(true);
    expect(await loginPage.getEmailValidationMessage()).not.toBe('');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-009 - Verify password is mandatory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillEmail(user.email);
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getPasswordValidity('valueMissing')).toBe(true);
    expect(await loginPage.getPasswordValidationMessage()).not.toBe('');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-010 - Verify both fields are mandatory', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getEmailValidity('valueMissing')).toBe(true);
    expect(await loginPage.getPasswordValidity('valueMissing')).toBe(true);
    expect(await loginPage.getEmailValidationMessage()).not.toBe('');
    expect(await loginPage.getPasswordValidationMessage()).not.toBe('');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-011 - Verify invalid email format is rejected', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillForm('invalid-email-format', registeredPassword);
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getEmailValidity('typeMismatch')).toBe(true);
    expect(await loginPage.getEmailValidationMessage()).toContain('@');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-012 - Verify password matching is case-sensitive', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page, 'CaseSensitive123');

    await loginPage.goto();
    await loginPage.fillForm(user.email, 'casesensitive123');
    const response = await loginPage.submitAndWaitForResponse();

    expect(response.status()).toBe(401);
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-013 - Verify email field boundary for an empty value', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getEmailValidity('valueMissing')).toBe(true);
    expect(await loginPage.getPasswordValidity('valueMissing')).toBe(true);
    expect(await loginPage.getEmailValidationMessage()).not.toBe('');
    expect(await loginPage.getPasswordValidationMessage()).not.toBe('');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-014 - Verify password field boundary for an empty value', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillEmail(user.email);
    await submitWithoutLoginRequest(page, loginPage);

    expect(await loginPage.getPasswordValidity('valueMissing')).toBe(true);
    expect(await loginPage.getPasswordValidationMessage()).not.toBe('');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-LGN-015 - Verify password is masked by default', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.fillPassword(registeredPassword);

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('TC-LGN-016 - Verify unauthenticated user cannot access a protected page', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/orders');

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('TC-LGN-018 - Verify valid JWT maintains login state after browser refresh', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, user.password);
    const response = await loginPage.submitAndWaitForResponse();
    expect(response.status()).toBe(200);

    await page.reload();
    await page.goto('/orders');

    await expect(page).toHaveURL(/\/orders$/);
    await expect(page).not.toHaveURL(/\/login$/);
  });

  test('TC-LGN-019 - Verify Signup link navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.signupLink.click();

    await expect(page).toHaveURL(/\/signup$/);
  });

  test('TC-LGN-020 - Verify login feedback is appropriate during submission', async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const user = await createRegisteredUser(page);

    await loginPage.goto();
    await loginPage.fillForm(user.email, user.password);
    await page.route('**/api/auth/login', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });

    const responsePromise = loginPage.submitAndWaitForResponse();
    await expect(
      loginPage.form.getByRole('button', { name: 'Logging in...' }),
    ).toBeVisible();
    const response = await responsePromise;

    expect(response.status()).toBe(200);
    await expect(page).toHaveURL(/\/$/);
  });
});
