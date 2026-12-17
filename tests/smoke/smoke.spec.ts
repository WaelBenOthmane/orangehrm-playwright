import { test, expect } from '@playwright/test'

test('Login page loaded succefully', async ({ page }) => {

    await page.goto('/web/index.php/auth/login')

    await expect(page).toHaveTitle('OrangeHRM')

})