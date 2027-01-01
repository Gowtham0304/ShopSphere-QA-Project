import { test, expect } from '@playwright/test';
import SignupPage from '../pages/SignupPage';

test('TC-SIGNUP-001 - Successful User Registration', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const uniqueId = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  const name = `QA User ${uniqueId}`;
  const email = `qa.user.${uniqueId}@example.com`;
  const password = 'Test@123';

  await signupPage.goto();
  await signupPage.fillForm(name, email, password);
  const signupResponse = await signupPage.submitAndWaitForResponse();
  expect(signupResponse.status()).toBe(201);

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

  const authStorage = await page.evaluate(() => ({
    token: localStorage.getItem('token'),
    user: localStorage.getItem('user'),
  }));

  expect(authStorage.token).not.toBeNull();
  expect(authStorage.user).not.toBeNull();
});

function createUniqueTestData(prefix: string) {
  const uniqueId = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;

  return {
    name: `QA ${prefix} ${uniqueId}`,
    email: `qa.${prefix.toLowerCase()}.${uniqueId}@example.com`,
    password: 'Test@123',
  };
}

test('TC-SIGNUP-002 - Verify Name is mandatory', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('name-required');

  await signupPage.goto();
  await signupPage.fillEmail(testData.email);
  await signupPage.fillPassword(testData.password);
  await signupPage.submit();

  expect(await signupPage.getNameValidity('valueMissing')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-003 - Verify Email is mandatory', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('email-required');

  await signupPage.goto();
  await signupPage.fillName(testData.name);
  await signupPage.fillPassword(testData.password);
  await signupPage.submit();

  expect(await signupPage.getEmailValidity('valueMissing')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-004 - Verify Password is mandatory', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('password-required');

  await signupPage.goto();
  await signupPage.fillName(testData.name);
  await signupPage.fillEmail(testData.email);
  await signupPage.submit();

  expect(await signupPage.getPasswordValidity('valueMissing')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-005 - Verify all mandatory fields are required', async ({ page }) => {
  const signupPage = new SignupPage(page);
  await signupPage.goto();
  await signupPage.submit();

  expect(await signupPage.getNameValidity('valueMissing')).toBe(true);
  expect(await signupPage.getEmailValidity('valueMissing')).toBe(true);
  expect(await signupPage.getPasswordValidity('valueMissing')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-006 - Verify invalid email format is rejected', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('invalid-email');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, 'invalid-email', testData.password);
  await signupPage.submit();

  expect(await signupPage.getEmailValidity('typeMismatch')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-007 - Verify password below minimum length is rejected', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('short-password');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, '12345');
  await signupPage.submit();

  expect(await signupPage.getPasswordValidity('tooShort')).toBe(true);
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-008 - Verify password with exactly six characters is accepted', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('six-char-password');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, '123456');
  const signupResponse = await signupPage.submitAndWaitForResponse();
  expect(signupResponse.status()).toBe(201);
  await expect(page).toHaveURL(/\/$/);
});

test('TC-SIGNUP-009 - Verify duplicate email registration is rejected', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('duplicate-email');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, testData.password);
  const firstSignupResponse = await signupPage.submitAndWaitForResponse();
  expect(firstSignupResponse.status()).toBe(201);

  await signupPage.goto();
  await signupPage.fillForm('QA Duplicate User', testData.email, 'Test@456');
  const duplicateSignupResponse = await signupPage.submitAndWaitForResponse();
  expect(duplicateSignupResponse.status()).toBe(409);
  await expect(page.getByText('Email already registered')).toBeVisible();
  await expect(page).toHaveURL(/\/signup$/);
});

test('TC-SIGNUP-010 - Verify successful registration displays Logout option', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('success-message');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, testData.password);
  const signupResponse = await signupPage.submitAndWaitForResponse();
  expect(signupResponse.status()).toBe(201);

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
});

test('TC-SIGNUP-011 - Verify successful registration redirects to Collection page', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('redirect');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, testData.password);
  const signupResponse = await signupPage.submitAndWaitForResponse();
  expect(signupResponse.status()).toBe(201);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
});

test('TC-SIGNUP-012 - Verify manual login is not required after registration', async ({ page }) => {
  const signupPage = new SignupPage(page);
  const testData = createUniqueTestData('manual-login');

  await signupPage.goto();
  await signupPage.fillForm(testData.name, testData.email, testData.password);
  const signupResponse = await signupPage.submitAndWaitForResponse();
  expect(signupResponse.status()).toBe(201);

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

  const authStorage = await page.evaluate(() => ({
    token: localStorage.getItem('token'),
    user: localStorage.getItem('user'),
  }));
  expect(authStorage.token).not.toBeNull();
  expect(authStorage.user).not.toBeNull();
});
