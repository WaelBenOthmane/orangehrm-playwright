import { test } from '@fixtures/test.fixture';
import { Assertions } from '@core/Assertions';

test('Login page loads', async ({ page, loginPage }) => {
  await loginPage.open();
  
    await Assertions.toHaveTitle(
        page,
        'OrangeHRM',
        'Login page title should be OrangeHRM',
    );
    
});
