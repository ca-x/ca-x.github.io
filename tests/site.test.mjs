import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'ultrahtml';
import { querySelectorAll } from 'ultrahtml/selector';

// Check the published contract independently of the catalog used at build time.
const origin = 'https://ca-x.github.io';
const apps = ['lune', 'yunn', 'moleapi', 'bitbit', 'minghub', 'anser-app'];
const locales = { 'zh-CN': '/', en: '/en/' };
const urls = [];

function asset(path) {
  assert.match(path, /^\/(?!\/)/, 'Resources must use local, root-relative URLs');
  assert.ok(statSync(`dist${path}`).size > 0, path);
}

for (const [locale, root] of Object.entries(locales)) {
  const en = locale === 'en';
  const other = en ? 'zh-CN' : 'en';
  const appPaths = apps.map((app) => `${root}${app}/`);

  for (const app of ['', ...apps]) {
    const suffix = app ? `${app}/` : '';
    const path = root + suffix;
    urls.push(origin + path);

    test(`${path} — SEO, localized navigation and local assets`, () => {
      const html = readFileSync(`dist${path}index.html`, 'utf8');
      const doc = parse(html);
      const all = (selector) => querySelectorAll(doc, selector).map((el) => el.attributes);
      const one = (selector) => {
        const nodes = all(selector);
        assert.equal(nodes.length, 1, selector);
        return nodes[0];
      };
      const links = (selector) => all(selector).map((link) => link.href);
      const og = (key) => one(`meta[property="og:${key}"]`).content;

      assert.equal(one('html').lang, locale);
      one('main h1');
      one('title');
      assert.match(og('title'), /CA-X/);
      assert.ok(og('description'));
      assert.equal(og('description'), one('meta[name="description"]').content);
      assert.equal(one('link[rel="canonical"]').href, origin + path);
      assert.equal(og('url'), origin + path);
      assert.ok(og('image:alt'));
      const cover = new URL(og('image'));
      assert.equal(cover.origin, origin);
      asset(cover.pathname);
      for (const [language, prefix] of Object.entries({ ...locales, 'x-default': '/' })) {
        assert.equal(one(`link[rel="alternate"][hreflang="${language}"]`).href, origin + prefix + suffix);
      }

      assert.deepEqual(links('nav a'), appPaths);
      assert.equal(one('[aria-current="page"]').href, path);
      assert.equal(one(`a[hreflang="${other}"]`).href, locales[other] + suffix);
      const websites = (app ? [app] : apps).map((slug) => slug === 'anser-app' ? `/anser/?lang=${en ? 'en' : 'zh-CN'}` : `/${slug}-web${root}`);
      assert.deepEqual(links(app ? 'main a.primary' : 'main a.site-link'), websites);
      for (const href of links('a')) {
        if (href.startsWith('#')) one(href);
        else if (!websites.includes(href)) asset(href.endsWith('/') ? `${href}index.html` : href);
      }
      if (app) {
        assert.equal(one('footer a').href, root);
        assert.ok(one('figure img').alt);
        assert.match(one('figcaption a').href, /\.webp$/);
        assert.ok(all('main h2').length >= 2);
      } else {
        assert.deepEqual(links('main a.overview-link'), appPaths);
      }
      if (!app || app === 'anser-app') {
        const capture = `anser-${en ? 'en' : 'zh'}.`;
        one('main img[src="/icons/anser.webp"]');
        one(`main img[src*="${capture}"]`);
        if (app) assert.ok(cover.pathname.includes(capture));
        else assert.match(og('description'), en ? /Anser/ : /雁字/);
      }
      if (!app || app === 'minghub') {
        const capture = `minghub-${en ? 'en' : 'zh'}.`;
        one('main img[src="/icons/minghub.webp"]');
        one(`main img[src*="${capture}"]`);
        if (app) {
          assert.ok(cover.pathname.includes(capture), 'Share the localized MingHub capture');
          assert.equal(og('image:alt'), one('figure img').alt);
          assert.match(og('title'), /EasyTier/);
          assert.match(html, /Ming Agent/);
          assert.match(html, /Wake-on-LAN/);
        } else {
          assert.match(og('description'), en ? /MingHub/ : /鸣枢/);
          assert.ok(og('image:alt').includes(en ? 'MingHub' : '鸣枢 MingHub'));
        }
      }
      if (!app || app === 'bitbit') {
        const name = en ? 'Bitbit' : '私屿 Bitbit';
        const capture = `bitbit-${en ? 'en' : 'zh'}.`;
        const requestAction = en
          ? 'If you allow sharing, anyone with the link can view and download files from that request only.'
          : '开启互看后，拿到链接的人可查看和下载本次收件的文件。';
        const ownerAction = en
          ? 'Only the owner can download or restore earlier versions.'
          : '只有文件所有者可以下载或恢复旧版本。';
        one('main img[src="/icons/bitbit.webp"]');
        one(`main img[src*="${capture}"]`);
        if (en) assert.doesNotMatch(html, /私屿/);
        else assert.match(og('description'), /私屿网盘/);
        if (app) {
          assert.equal(og('title'), `${name} · ${en ? 'Personal cloud storage' : '个人网盘'} | CA-X`);
          assert.match(html, en ? /Standard includes basic search/ : /标准版含基础搜索/);
          assert.match(html, en ? /unless you join one/ : /不会出现组织选项/);
          assert.match(html, en ? /Only Ultimate plans that include this feature/ : /仅限包含此功能的旗舰版套餐/);
          assert.doesNotMatch(html, /Not yet released|首个版本尚未发布|release candidate|候选版/i);
          assert.match(html, /Linux amd64 · Docker Compose v2/);
          assert.doesNotMatch(og('description'), /一起编辑|实时协作|collaborat|edit together/i);
          assert.match(html, en ? /File version history/ : /文件历史版本/);
          assert.match(html, en ? /Real-time collaboration/ : /多人实时协作/);
          assert.match(html, en ? /Optional features for Ultimate/ : /旗舰版可选功能/);
          assert.match(html, en ? /Markdown with AnyDoc/ : /AnyDoc 将文档转为 Markdown/);
          for (const action of [ownerAction, requestAction]) {
            assert.ok(querySelectorAll(doc, '.notes p').some((p) =>
              p.children.some((node) => node.value?.includes(action)),
            ));
          }
          assert.match(html, en ? /private by default/ : /默认只能上传/);
          assert.ok(cover.pathname.includes(capture), 'Share the localized Bitbit capture');
          assert.equal(og('image:alt'), one('figure img').alt);
          assert.match(og('image:alt'), en ? /Bitbit/ : /私屿网盘/);
          assert.ok(one('figcaption a').href.includes(capture));
        } else {
          assert.ok(og('image:alt').includes(name));
          assert.equal(cover.pathname, en ? '/cover-en.png' : '/cover-zh.png');
        }
        // Retrieving a file version or a submission is not a software download offer.
        assert.equal(all('a[download]').length, 0);
        assert.doesNotMatch(app ? html.replace(ownerAction, '').replace(requestAction, '') : html, /下载|\bdownload\b|[¥￥$]/i);
      }

      assert.equal(all('script, iframe, object, embed').length, 0);
      for (const { rel, href } of all('link')) {
        if (!['alternate', 'canonical'].includes(rel)) asset(href);
      }
      for (const { src, alt, width, height, srcset, sizes } of all('img')) {
        asset(src);
        assert.equal(typeof alt, 'string');
        assert.ok(width > 0 && height > 0, src);
        if (srcset) {
          assert.ok(sizes);
          for (const candidate of srcset.split(',')) asset(candidate.trim().split(/\s/)[0]);
        }
      }
      for (const [, url] of html.matchAll(/url\(([^)]+)\)/g)) asset(url);
    });
  }
}

test('sitemap and robots expose all localized pages', () => {
  const xml = readFileSync('dist/sitemap.xml', 'utf8');
  const locations = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
  assert.deepEqual(locations.sort(), urls.sort());
  assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(`Sitemap: ${origin}/sitemap.xml`));
});
