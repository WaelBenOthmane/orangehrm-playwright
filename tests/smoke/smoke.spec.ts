import { test } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { Assertions } from '@core/Assertions';
test('Login page loads', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await Assertions.toHaveTitle(
    page,
    'OrangeHRM',
    'Login page title should be OrangeHRM',
  );
});
