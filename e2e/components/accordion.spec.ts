import { expect, test } from '../fixtures/base.fixture';
import { COMPONENT_IDS } from '../utils/component-ids';
import { componentPreview, expectPreviewScreenshot, snapshotVariants } from '../utils/visual.helpers';

test.describe('Accordion', () => {
	snapshotVariants('accordion', COMPONENT_IDS.accordion);

	// Each test also checks that every item expands, so it covers the expand behavior too.
	test.describe('Expanded snapshots', () => {
		for (const id of COMPONENT_IDS.accordion) {
			test(`captures expanded states in ${id}`, async ({ page }) => {
				const card = await componentPreview(page, id);
				const items = card.locator('[data-slot=accordion] > [data-slot=accordion-item]');
				expect(await items.count()).toBeGreaterThan(0);

				// Radix unmounts closed content, so nested items appear as their parents open: count live.
				for (let i = 0; i < (await items.count()); i++) {
					// Pin the item: opening it can collapse a sibling and shift the live nth() index.
					await items.nth(i).evaluate((element, index) => element.setAttribute('data-e2e-item', String(index)), i);
					const item = card.locator(`[data-e2e-item="${i}"]`);
					const trigger = item.locator('button[data-slot="accordion-trigger"]').first();
					const content = item.locator('[data-slot=accordion-content]').first();

					await trigger.scrollIntoViewIfNeeded();
					const expanded = await trigger.getAttribute('aria-expanded');
					if (expanded !== 'true') {
						await trigger.click();
					}

					await expect(trigger).toHaveAttribute('aria-expanded', 'true');
					await expect(content).toHaveAttribute('data-state', 'open');
					await expectPreviewScreenshot(page, card, `accordion-expanded/${id}-item-${i + 1}.png`, { soft: true });
				}
			});
		}
	});
});
