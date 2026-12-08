import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
	testDir: './e2e',
	timeout: 120_000,
	fullyParallel: true,
	forbidOnly: !!process.env['CI'],
	retries: process.env['CI'] ? 2 : 0,
	workers: process.env['CI'] ? 1 : undefined,
	reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
	snapshotDir: './e2e/snapshots',
	// Baselines were captured from the Angular build on another machine. Allow sub-1% differences,
	// which are text anti-aliasing (font rasterization) rather than layout changes.
	expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
	snapshotPathTemplate: '{snapshotDir}/{arg}-{projectName}{ext}',
	use: {
		baseURL: 'http://localhost:4200',
		trace: 'on-first-retry',
		screenshot: 'only-on-failure',
		viewport: { width: 1280, height: 800 },
		// Use a locally installed Chromium when the Playwright-managed one is unavailable.
		launchOptions: process.env['PW_CHROMIUM_PATH'] ? { executablePath: process.env['PW_CHROMIUM_PATH'] } : {},
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
		},
	],
	webServer: {
		command: 'pnpm start',
		url: 'http://localhost:4200',
		reuseExistingServer: !process.env['CI'],
		timeout: 120_000,
		stdout: 'ignore',
		stderr: 'pipe',
	},
});
