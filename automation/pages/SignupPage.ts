import type { Locator, Page, Response } from '@playwright/test';

export default class SignupPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly form: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;
  readonly errorMessage: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Create account' });
    this.form = page.locator('form.auth-form');
    this.nameInput = page.getByPlaceholder('Full name');
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password (min 6 chars)');
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    this.errorMessage = page.locator('p.error');
    this.loginLink = page.getByRole('link', { name: 'Log in' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/signup');
  }

  async fillName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async fillForm(name: string, email: string, password: string): Promise<void> {
    await this.fillName(name);
    await this.fillEmail(email);
    await this.fillPassword(password);
  }

  async submit(): Promise<void> {
    await this.signUpButton.click();
  }

  async submitAndWaitForResponse(): Promise<Response> {
    const responsePromise = this.waitForSignupResponse();
    await this.submit();
    return responsePromise;
  }

  waitForSignupResponse(): Promise<Response> {
    return this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/auth/signup') &&
        response.request().method() === 'POST',
    );
  }

  async getNameValidity(property: 'valueMissing'): Promise<boolean> {
    return this.nameInput.evaluate(
      (element: HTMLInputElement, validityProperty) =>
        element.validity[validityProperty],
      property,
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

  async getPasswordValidity(
    property: 'valueMissing' | 'tooShort',
  ): Promise<boolean> {
    return this.passwordInput.evaluate(
      (element: HTMLInputElement, validityProperty) =>
        element.validity[validityProperty],
      property,
    );
  }
}
