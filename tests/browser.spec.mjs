import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const apps = ['lune/', 'yunn/', 'moleapi/', 'bitbit/', 'minghub/', 'anser-app/'];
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

for (const [slug, chinese, english] of [['bitbit', '私屿', 'Bitbit'], ['minghub', '鸣枢', 'MingHub'], ['anser-app', '雁字', 'Anser']]) {
  test(`${english} uses localized names and same-host website links`, async ({ page }) => {
    for (const root of ['/', '/en/']) {
      const zh = root === '/';
      const name = zh ? `${chinese} ${english}` : english;
      const website = slug === 'anser-app' ? `/anser/?lang=${zh ? 'zh-CN' : 'en'}` : `/${slug}-web${root}`;
      const directoryLink = zh ? `${name} 官网` : `${name} website`;
      const overviewLink = zh ? `访问${chinese}官网` : `Visit ${name} website`;
      await page.goto(root);
      await expect(page.getByRole('heading', { name, exact: true, level: 2 })).toBeVisible();
      await expect(page.getByRole('link', { name: directoryLink, exact: true })).toHaveAttribute('href', website);
      await page.getByRole('navigation').getByRole('link', { name: zh ? chinese : english, exact: true }).click();
      await expect(page).toHaveURL(`${root}${slug}/`);
      await expect(page.getByRole('heading', { name, exact: true, level: 1 })).toBeVisible();
      await expect(page.getByRole('link', { name: overviewLink, exact: true })).toHaveAttribute('href', website);
    }
  });
}

test('Bitbit explains the format plugin and optional Ultimate features without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  for (const zh of [true, false]) {
    await page.goto(zh ? '/bitbit/' : '/en/bitbit/');
    const note = (name) => page.locator('.notes section').filter({ has: page.getByRole('heading', { name }) });
    const documents = note(/AnyDoc/);
    await expect(documents).toContainText(zh ? /专业版和旗舰版.*格式插件/ : /Pro and Ultimate.*format plugins/);
    await expect(documents).toContainText('Markdown');
    await expect(documents).toContainText(zh ? '浏览器本地' : 'locally in your browser');
    await expect(documents).toContainText(zh ? '不会上传给第三方' : 'not sent to third parties');
    await expect(page.getByText('Linux amd64 · Docker Compose v2')).toBeVisible();
    const terms = note(zh ? /旗舰版可选功能/ : /Optional features for Ultimate/);
    await expect(terms).toContainText(zh ? /标准版和专业版均不含.*多人实时协作/ : /Standard and Pro include neither.*nor real-time collaboration/);
    await expect(terms).toContainText(zh ? '逐项列明' : 'explicitly included');
    await expect(terms).toContainText(zh ? '互不依赖，也无需创建或加入组织' : 'Neither requires the other or an organization');
    await expect(terms).toContainText(zh ? /旧授权.*续期/ : /Existing licenses.*renewal/i);
    await expect(terms).toContainText(zh ? '购买前请确认所选套餐' : 'Before buying, check that your plan includes');
    const history = note(zh ? /文件历史版本/ : /File version history/);
    await expect(history).toContainText(zh ? '本地普通文件' : 'regular files stored locally');
    await expect(history).toContainText(zh ? '不是回收站' : 'not a recycle bin');
    await expect(history).toContainText(zh ? '删除文件会一并删除历史版本' : 'deleting the file also deletes its history');
    const collaboration = note(zh ? /多人实时协作/ : /Real-time collaboration/);
    await expect(collaboration).toContainText(zh ? '仅限 Web 文本编辑器' : 'limited to the web text editor');
    await expect(collaboration).toContainText(zh ? '旗舰版站点获授此功能后' : 'site’s Ultimate license includes it');
    await expect(collaboration).toContainText(zh ? '有文件编辑权限的普通成员' : 'any member with edit access to the file');
    await expect(collaboration).toContainText(zh ? '无需管理员身份' : 'No admin role is needed');
    await expect(collaboration).toContainText(zh ? '直接授权给个人不需要组织' : 'Direct grants need no organization');
    await expect(collaboration).toContainText(zh
      ? /通过组织或部门授予编辑权限.*单独获得“组织与部门共享”授权/
      : /through an organization or department.*requires the separate sharing option/);
  }
  await page.close();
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
