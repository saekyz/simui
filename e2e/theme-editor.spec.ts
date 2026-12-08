import { expect, test } from './fixtures/base.fixture';

test.describe('Theme editor', () => {
	test('keeps route tabs and editor controls reactive', async ({ page }) => {
		await page.goto('/theme-editor');
		await page.waitForLoadState('networkidle');

		const preview = page.locator('[data-slot=editor-preview]').filter({ visible: true }).first();
		await expect(preview).toBeVisible({ timeout: 10_000 });

		await preview.getByText('Tasks', { exact: true }).click();
		await expect(page).toHaveURL(/#tasks$/);
		await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

		await page.reload();
		await expect(preview).toBeVisible({ timeout: 10_000 });
		await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

		await preview.getByText('Examples', { exact: true }).click();
		await page.getByRole('button', { name: 'Layout' }).click();

		const radius = page.locator('[data-slot=radius-slider]');
		await radius.locator('button').click();
		const radiusInput = radius.getByRole('spinbutton', { name: 'Radius value in rem' });
		await radiusInput.fill('2');
		await expect(radiusInput).toHaveValue('2');
	});

	test('edits a theme color with the reusable picker and restores trigger focus', async ({ page }) => {
		await page.goto('/theme-editor');
		await page.waitForLoadState('networkidle');

		const row = page.locator('[data-slot=editor-color-picker]#color-picker-primary').filter({ visible: true }).first();
		await expect(row).toBeVisible({ timeout: 10_000 });
		await expect(row.locator('input[type="color"]')).toHaveCount(0);

		const trigger = row.getByRole('button', { name: 'Edit Primary color' });
		await trigger.click();
		const picker = page.locator('[data-slot=popover-content] [data-slot=color-picker]');
		await expect(picker).toBeVisible();

		await picker.getByRole('button', { name: 'Select #f43f5e' }).click();
		await expect(row.getByRole('textbox')).toHaveValue('#F43F5E');

		await page.keyboard.press('Escape');
		await expect(picker).toBeHidden();
		await expect(trigger).toBeFocused();
	});
});
