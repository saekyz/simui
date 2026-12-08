import { expect, test } from '../fixtures/base.fixture';

// The React registry starts with a single Radix UI release, so version switching is covered by
// unit tests; this checks the header badge, changelog link, code sheet, and legacy URL cleanup.
test.describe('versioned Radix UI registry', () => {
	test('keeps normal URLs clean and shows the selected version across the showcase', async ({ page }) => {
		await page.goto('/components/button?theme=dark#button-01');
		await expect(page).toHaveURL(/theme=dark#button-01$/);

		const versionBadge = page.getByRole('button', { name: /^Radix UI .+\. Change version$/ });
		await expect(versionBadge).toBeVisible();
		const versionLabel = await versionBadge.getAttribute('aria-label');
		const initialVersion = versionLabel?.match(/^Radix UI (.+)\. Change version$/)?.[1];
		expect(initialVersion).toBeTruthy();
		await versionBadge.click();
		await expect(page.getByText('Source compatibility')).toBeVisible();
		await expect(page.getByRole('combobox', { name: 'Radix UI version' })).toBeVisible();
		await page.getByRole('link', { name: 'View full changelog' }).click();
		await expect(page).toHaveURL(/\/changelog$/);
		const changelog = page.getByRole('main');
		await expect(changelog.getByRole('heading', { name: 'SimUI changelog' })).toBeVisible();
		await expect(changelog.getByRole('heading', { name: 'What changed in SimUI' })).toBeVisible();
		await expect(changelog.getByText('SimUI is now built with React and Radix UI')).toBeVisible();
		await page.goBack();
		await expect(page).toHaveURL(/\/components\/button\?theme=dark#button-01$/);

		const firstCard = page.locator('[data-slot="component-card"]').first();
		await firstCard.getByRole('button', { name: 'View code' }).click();
		await expect(page.getByText(`for Radix UI ${initialVersion}`).first()).toBeVisible();
		await expect(page.getByText(`npx shadcn@latest add`).first()).toBeVisible();
		await page.keyboard.press('Escape');

		await firstCard.getByRole('button', { name: 'Open full view' }).click();
		await expect(page).toHaveURL(/theme=dark&full=#button-01$/);
		await page.getByRole('button', { name: 'Close full view' }).click();
		await expect(page).toHaveURL(/theme=dark$/);

		// Old SpartanUI links still open, without the stale query parameter.
		await page.goto('/components/button?spartan=1.1.2');
		await expect(page).toHaveURL(/\/components\/button$/);
		await expect(page.getByRole('button', { name: `Radix UI ${initialVersion}. Change version` })).toBeVisible();
	});
});
