import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function expectNoAxeViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 2, name: '4 flights' })).toBeVisible();
});

test('keyboard users can skip straight to the main content', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.locator('main#main')).toBeFocused();
});

test('keyboard users can sort, choose a fare and see the total', async ({ page }) => {
  const sort = page.getByRole('combobox', { name: 'Sort by' });
  await sort.focus();
  await page.keyboard.press('Enter'); // open
  await page.keyboard.press('ArrowDown'); // Lowest price → Shortest duration
  await page.keyboard.press('Enter'); // choose
  await expect(page.getByRole('heading', { level: 3 }).first()).toContainText('Delta Air Lines');

  await page.keyboard.press('Tab'); // first fare of the first card
  await page.keyboard.press('ArrowRight'); // Basic → Main
  await expect(page.getByRole('radio', { name: 'Main · $359' })).toBeChecked();

  const summary = page.getByRole('complementary', { name: 'Your selection' });
  await expect(summary).toContainText('Delta Air Lines DL 420 · Main fare');
  await expect(summary).toContainText('$401');
  await expect(page.locator('.cdk-live-announcer-element')).toContainText(
    'Selected Delta Air Lines DL 420, Main fare. Total $401.',
  );
  const continueButton = page.getByRole('button', { name: 'Continue' });
  await expect(continueButton).toBeEnabled();
  await continueButton.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status').filter({ hasText: 'Flight saved.' })).toBeVisible();
});

test('fits a 320 px wide screen without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });

  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});

test('page has no detectable WCAG A/AA violations before and after a selection and Continue', async ({
  page,
}) => {
  await expectNoAxeViolations(page);

  await page.getByRole('radio', { name: 'Main · $309' }).check();

  await expect(page.locator('.flight-card--selected')).toContainText('Selected');
  await expectNoAxeViolations(page);

  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByText('Flight saved.')).toBeVisible();
  await expectNoAxeViolations(page);
});
