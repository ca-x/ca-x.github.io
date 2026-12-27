import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const apps = ['lune/', 'yunn/', 'moleapi/', 'bitbit/'];
const paths = ['/', '/en/'].flatMap((root) => [root, ...apps.map((app) => root + app)]);

async function checkLayout(page) {
  const issues = await page.evaluate(() => {
    const issues = [];
    if (document.documentElement.scrollWidth > innerWidth) issues.push('horizontal overflow');
    for (const el of document.querySelectorAll('a, h1, h2, p')) {
      const rect = el.getBoundingClientRect();
      if (rect.left < 0 || rect.right > innerWidth || el.scrollWidth > el.clientWidth + 1) {
        issues.push(`overflow: ${el.innerText}`);
      }
      if (el.matches('a') && (rect.width < 44 || rect.height < 44)) {
        issues.push(`small hit area: ${el.innerText}`);
      }
    }
    return issues;
  });
  expect(issues, `${page.url()} at ${page.viewportSize().width}px`).toEqual([]);
}

for (const [colorScheme, width, height] of [['light', 1440, 900], ['dark', 390, 844]]) {
  test.describe(`${width}px ${colorScheme}`, () => {
    test.use({ colorScheme, viewport: { width, height } });

    for (const path of paths) {
      test(`${path} loads locally and passes accessibility checks`, async ({ page, baseURL }) => {
        const errors = [];
        page.on('pageerror', (err) => errors.push(err.message));
        page.on('response', (res) => {
          if (!res.ok()) errors.push(`${res.status()} ${res.url()}`);
        });
        page.on('requestfailed', (req) => errors.push(req.url()));
        await page.route('**/*', (route) => {
          if (new URL(route.request().url()).origin === baseURL) return route.continue();
          return route.abort();
        });
        await page.goto(path);
        await page.evaluate(async () => {
          await document.fonts.ready;
          for (const img of document.images) {
            img.loading = 'eager';
            await img.decode();
          }
        });
        expect(errors).toEqual([]);
        await checkLayout(page);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)])).toEqual([]);
      });
    }
  });
}

test('Bitbit uses localized names in the directory, navigation and overview', async ({ page }) => {
  for (const root of ['/', '/en/']) {
    const zh = root === '/';
    const name = zh ? '私屿 Bitbit' : 'Bitbit';
    const website = `https://ca-x.github.io/bitbit-web${root}`;
    const directoryLink = zh ? '私屿 Bitbit 官网' : 'Bitbit website';
    const overviewLink = zh ? '访问私屿官网' : 'Visit Bitbit website';
    await page.goto(root);
    await expect(page.getByRole('heading', { name, exact: true, level: 2 })).toBeVisible();
    await expect(page.getByRole('link', { name: directoryLink, exact: true })).toHaveAttribute('href', website);
    await page.getByRole('navigation').getByRole('link', { name: zh ? '私屿' : 'Bitbit', exact: true }).click();
    await expect(page).toHaveURL(`${root}bitbit/`);
    await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: overviewLink, exact: true })).toHaveAttribute('href', website);
  }
});

test('thumbnail, website and language links work without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  await page.goto('/');
  for (const app of apps) {
    const card = page.locator('.app').filter({ has: page.locator(`a[href="/${app}"]`) });
    await card.scrollIntoViewIfNeeded();
    await card.locator('.site-link').click({ trial: true });
    const { x, y, width, height } = await card.locator('.thumbnail').boundingBox();
    await page.mouse.click(x + width / 2, y + height / 2);
    await expect(page).toHaveURL(`/${app}`);
    await page.locator('a[hreflang="en"]').click();
    await expect(page).toHaveURL(`/en/${app}`);
    await expect(page.locator('nav [aria-current="page"]')).toHaveAttribute('href', `/en/${app}`);
    await page.locator('a[hreflang="zh-CN"]').click();
    await page.locator('footer a').click();
    await expect(page).toHaveURL('/');
  }
  await page.close();
});

test('keyboard skip, focus indication, reduced motion and back to top', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Tab');
  const first = page.locator('main a').first();
  await expect(first).toBeFocused();
  expect(await first.evaluate((a) => getComputedStyle(a, '::after').outlineStyle)).toBe('solid');
  await first.hover();
  await expect(page.locator('.thumbnail img').first()).toHaveCSS('transform', 'none');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/en/lune/');
  await page.locator('footer a').click();
  await page.locator('footer a').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('small screens, tablets, landscape and large text reflow', async ({ page }) => {
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[320, 640], [375, 812], [768, 1024], [844, 390], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      await checkLayout(page);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addStyleTag({ content: 'html:root { font-size: 200% }' });
    await checkLayout(page);
  }
});
