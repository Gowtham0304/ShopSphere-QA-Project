import type { Locator, Page, Response } from '@playwright/test';

export default class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly signupLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Log in' });
    this.form = page.locator('form.auth-form');
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.errorMessage = page.locator('p.error');
    this.signupLink = page.getByRole('link', { name: 'Create an account' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async fillForm(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
  }

  async submit(): Promise<void> {
    await this.loginButton.click();
  }

  async submitAndWaitForResponse(): Promise<Response> {
    const responsePromise = this.waitForLoginResponse();
    await this.submit();
    return responsePromise;
  }

  waitForLoginResponse(): Promise<Response> {
    return this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/auth/login') &&
        response.request().method() === 'POST',
    );
  }

  async getEmailValidity(
    property: 'valueMissing' | 'typeMismatch',
  ): Promise<boolean> {
    return this.emailInput.evaluate(
      (element: HTMLInputElement, validityProperty) =>
        element.validity[validityProperty],
      property,
    );
  }

  async getPasswordValidity(property: 'valueMissing'): Promise<boolean> {
    return this.passwordInput.evaluate(
      (element: HTMLInputElement, validityProperty) =>
        element.validity[validityProperty],
      property,
    );
  }

  async getEmailValidationMessage(): Promise<string> {
    return this.emailInput.evaluate(
      (element: HTMLInputElement) => element.validationMessage,
    );
  }

  async getPasswordValidationMessage(): Promise<string> {
    return this.passwordInput.evaluate(
      (element: HTMLInputElement) => element.validationMessage,
    );
  }
}
