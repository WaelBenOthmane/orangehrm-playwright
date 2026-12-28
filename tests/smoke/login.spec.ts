import { test } from '@fixtures/test.fixture';
import { LoginPage } from '@pages/LoginPage';
import { ENV } from '@core/ENV';
import { Assertions } from '@core/Assertions';
import { DashboardPage } from '@pages/DashboardPage';
import { invalidLoginData } from '@data/loginData';

test.describe('Login feature tests', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('TC01 - should log in with valid credentials', async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ENV.getEnv('USER_NAME'), ENV.getEnv('USER_PASSWORD'));
    await Assertions.toHaveURL(
      page,
      DashboardPage.PATH,
      'User should land on the dashboard',
    );
    await Assertions.toBeVisible(
      dashboardPage.getHeading(),
      'Dashboard Heading text should be visible',
    );
  });

  for (const data of invalidLoginData) {
    test(`${data.id} - ${data.caseName}`, async ({ page, loginPage }) => {
      await loginPage.login(data.username, data.password);
      await Assertions.toHaveText(
        loginPage.getErrorAlert(),
        'Invalid credentials',
        'Should show error when password or username is invalid',
      );
      await Assertions.toHaveURL(page, LoginPage.PATH);
    });
  }

  test('TC04 - should require both fields when empty', async ({
    loginPage,
  }) => {
    await loginPage.login('', '');
    await Assertions.toHaveText(
      loginPage.getRequiredMessages(),
      ['Required', 'Required'],
      'Error messages should be "Required"',
    );
  });

  test('TC05 - should require the password when empty', async ({
    loginPage,
  }) => {
    await loginPage.login(ENV.getEnv('USER_NAME'), '');
    await Assertions.toHaveText(
      loginPage.getRequiredMessages(),
      'Required',
      'Error message should be "Required"',
    );
  });
});
