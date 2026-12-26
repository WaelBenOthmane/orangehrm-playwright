import { BasePage } from '@core/BasePage';
import { Locator, Page } from '@playwright/test';

export class DashboardPage extends BasePage {
  static readonly PATH = '/web/index.php/dashboard/index';

  private readonly headingText: Locator;

  constructor(page: Page) {
    super(page);
    this.headingText = page
      .getByRole('heading', { name: 'Dashboard' })
      .describe('Dashboard heading');
  }

  getHeading(): Locator {
    return this.headingText;
  }
}
