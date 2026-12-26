import { Page, Locator } from '@playwright/test';
import { BasePage } from '@core/BasePage';

export class LoginPage extends BasePage {
  //Elements
  static readonly PATH = '/web/index.php/auth/login';

  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly alertErrorMessage: Locator;
  private readonly requiredMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page
      .getByPlaceholder('Username')
      .describe('Username input');
    this.passwordInput = page
      .getByPlaceholder('Password')
      .describe('Password input');
    this.loginButton = page
      .getByRole('button', { name: 'Login' })
      .describe('Login button');
    this.alertErrorMessage = page
      .locator('.oxd-alert')
      .describe('Login error alert');
    this.requiredMessage = page
      .locator('.oxd-input-field-error-message')
      .describe('Required field messages');
  }

  //Method

  async open() {
    await this.goto(LoginPage.PATH);
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password, { sensitive: true });
    await this.click(this.loginButton);
  }

  getErrorAlert(): Locator {
    return this.alertErrorMessage;
  }

  getRequiredMessages(): Locator {
    return this.requiredMessage;
  }
}
