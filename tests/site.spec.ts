import { test, expect } from '@playwright/test';

const isMobile = (name: string) => name === 'mobile';

test.describe('professional pages', () => {
  test('home is the game, with a no-JS fallback linking the professional pages', async ({ page, browser }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Shahiq Imam/);
    await expect(page.locator('#hud-map button')).toHaveCount(9);
    await expect(page.locator('a.btn-quick')).toHaveAttribute('href', '/resume/');
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const nojs = await ctx.newPage();
    await nojs.goto('/');
    await expect(nojs.getByRole('link', { name: 'Résumé', exact: true })).toHaveAttribute('href', '/resume/');
    await expect(nojs.getByRole('link', { name: 'Projects', exact: true })).toBeVisible();
    await ctx.close();
  });

  test('professional pages work without JavaScript', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/resume/');
    await expect(page.getByRole('heading', { level: 1, name: 'Shahiq Imam' })).toBeVisible();
    await expect(page.getByText('Full-Stack Engineer · Cybersecurity & GRC').first()).toBeVisible();
    await expect(page.locator('.resume')).toContainText('shahiqimam@gmail.com');
    await page.goto('/projects/');
    await expect(page.locator('#project-grid .pcard').first()).toBeVisible();
    await ctx.close();
  });

  test('old /world/ links redirect to the game, keeping the project hash', async ({ page }) => {
    await page.goto('/world/#project=releaseboard');
    await expect(page).toHaveURL(/\/#project=releaseboard$/);
    await expect(page.locator('#project-dialog')).toBeVisible({ timeout: 8000 });
  });

  test('every page in the sitemap loads with a title, h1 and canonical URL', async ({ page, request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    const paths = [...xml.matchAll(/<loc>https:\/\/shahiqimam\.github\.io(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(20);
    for (const p of paths) {
      const res = await page.goto(p);
      expect(res?.status(), p).toBe(200);
      if (p !== '/') await expect(page.locator('h1').first(), p).toBeVisible();
      await expect(page.locator('link[rel=canonical]'), p).toHaveAttribute('href', `https://shahiqimam.github.io${p}`);
    }
  });

  test('project page deep link shows details and labels mockups', async ({ page }) => {
    await page.goto('/projects/authforge/');
    await expect(page.getByRole('heading', { level: 1, name: 'AuthForge' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Highlights' })).toBeVisible();
    await expect(page.locator('figure.shot figcaption')).toContainText('Design mockup');
    await expect(page.getByRole('link', { name: /Source code/ })).toHaveAttribute('href', 'https://github.com/shahiqimam/secure-auth-service');
  });

  test('project archive filters and keeps the filter in the URL', async ({ page }) => {
    await page.goto('/projects/');
    const cards = page.locator('#project-grid .pcard');
    const total = await cards.count();
    await page.getByLabel('Security & GRC').check();
    await expect(page).toHaveURL(/\?area=security/);
    const visible = page.locator('#project-grid .pcard:visible');
    const n = await visible.count();
    expect(n).toBeGreaterThan(0);
    expect(n).toBeLessThan(total);
    await expect(page.locator('#count')).toHaveText(`Showing ${n} of ${total} projects`);
    await page.reload();
    await expect(page.getByLabel('Security & GRC')).toBeChecked();
    await expect(visible).toHaveCount(n);
  });

  test('404 page exists and links home', async ({ request }) => {
    const res = await request.get('/404.html');
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain('off the map');
  });

  test('skip link is the first focusable element', async ({ page }, info) => {
    test.skip(isMobile(info.project.name), 'keyboard test');
    await page.goto('/projects/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip')).toBeFocused();
  });

  test('no horizontal overflow on key pages', async ({ page }) => {
    for (const p of ['/projects/', '/skills/', '/experience/', '/projects/complai/', '/resume/']) {
      await page.goto(p);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, p).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('pixel world', () => {
  test('loads, has a zone map and keyboard travel', async ({ page }, info) => {
    await page.goto('/');
    await expect(page.locator('#hud-map button')).toHaveCount(9);
    await expect(page.locator('#zone-label')).toHaveText('Boot');
    if (!isMobile(info.project.name)) {
      await page.locator('body').click({ position: { x: 5, y: 300 } });
      for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
      await expect(page.locator('#zone-label')).not.toHaveText('Boot', { timeout: 5000 });
    }
    await page.locator('#hud-map button').nth(4).click();
    await expect(page.locator('#zone-label')).toHaveText('Build District', { timeout: 5000 });
  });

  test('project dialog opens, links to the full page and closes with Escape', async ({ page }) => {
    await page.goto('/');
    await page.locator('#hud-map button').nth(5).click();
    await page.waitForTimeout(800);
    await page.locator('#world [data-project="authforge"]').click();
    const dialog = page.locator('#project-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Full project page/ })).toHaveAttribute('href', '/projects/authforge/');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('deep link opens a project in the world', async ({ page }) => {
    await page.goto('/#project=releaseboard');
    await expect(page.locator('#project-dialog')).toBeVisible({ timeout: 8000 });
    await expect(page.locator('#pd-title')).toContainText('ReleaseBoard');
  });

  test('links back to the professional view', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('a.btn-quick')).toHaveAttribute('href', '/resume/');
  });
});

test.describe('world map', () => {
  test('opens from the HUD, marks where you are, and fast-travels', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /World map/ }).click();
    const map = page.getByRole('dialog', { name: 'World map' });
    await expect(map).toBeVisible();
    const tiles = map.locator('.wmap-tile');
    await expect(tiles).toHaveCount(9);
    await expect(map.locator('[aria-current="location"]')).toContainText('Boot');
    await map.getByRole('button', { name: /Summit/ }).click();
    await expect(map).toBeHidden();
    await expect(page.locator('#zone-label')).toHaveText('Summit', { timeout: 6000 });
  });

  test('works from the keyboard: M opens, arrows move, Enter travels, Esc closes', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'keyboard test');
    await page.goto('/');
    await page.keyboard.press('m');
    const map = page.getByRole('dialog', { name: 'World map' });
    await expect(map).toBeVisible();
    await expect(map.locator('.wmap-tile').first()).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(map.locator('.wmap-tile').nth(2)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#zone-label')).toHaveText('Experience', { timeout: 6000 });
    await page.keyboard.press('m');
    await expect(map).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(map).toBeHidden();
    await expect(page.locator('#map-open')).toBeFocused();
  });
});
