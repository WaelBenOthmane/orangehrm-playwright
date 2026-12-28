import { test } from '@fixtures/test.fixture';
import { Assertions } from '@core/Assertions';
import { DashboardPage } from '@pages/DashboardPage';

test('TC06 - should open the dashboard directly when authenticated', async ({
  page,
  dashboardPage,
}) => {
  await dashboardPage.open();
  await Assertions.toHaveURL(
    page,
    DashboardPage.PATH,
    'Authenticated user should reach the dashboard without logging in',
  );
  await Assertions.toBeVisible(
    dashboardPage.getHeading(),
    'Dashboard heading should be visible',
  );
});
