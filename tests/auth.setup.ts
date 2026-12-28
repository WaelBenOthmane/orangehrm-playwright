import { test as setup } from '@fixtures/test.fixture';
import { ENV } from '@core/ENV';
import { Assertions } from '@core/Assertions';
import { DashboardPage } from '@pages/DashboardPage';
import { LoginPage } from '@pages/LoginPage';
import { AUTH_FILE } from '@core/constants';

setup('authenticate as Admin', async ({ page, loginPage, dashboardPage }) => {
  await loginPage.open();
  await loginPage.login(ENV.getEnv('USER_NAME'), ENV.getEnv('USER_PASSWORD'));
  await Assertions.toHaveURL(
    page,
    DashboardPage.PATH,
    'Setup: login should reach the dashboard',
  );
  await Assertions.toBeVisible(
    dashboardPage.getHeading(),
    'Setup: dashboard heading should be visible',
  );

  await page.context().storageState({ path: AUTH_FILE });
});
