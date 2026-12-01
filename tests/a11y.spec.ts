import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Automated WCAG 2.x A/AA checks. This catches common issues (contrast, names,
// landmarks, headings); it is not a substitute for manual screen-reader testing.
const pages = ['/', '/experience/', '/projects/', '/projects/authforge/', '/skills/', '/credentials/', '/resume/', '/world/'];

for (const path of pages) {
  test(`axe: ${path}`, async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'run once');
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    const summary = serious.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}× ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
    expect(summary, summary.join('\n')).toEqual([]);
  });
}
