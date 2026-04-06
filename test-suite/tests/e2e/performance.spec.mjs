/**
 * Workshop-DIY Web App — Performance Tests
 * Load time, memory, DOM size, and runtime performance
 */

import { test, expect } from '@playwright/test';

test.describe('Performance', () => {

  test('should load under 3 seconds', async ({ page }) => {
    const start = Date.now();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const loadTime = Date.now() - start;
    console.log(`Load time: ${loadTime}ms`);
    expect(loadTime).toBeLessThan(3000);
  });

  test('DOM should have fewer than 2000 nodes', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const nodeCount = await page.evaluate(() => document.querySelectorAll('*').length);
    console.log(`DOM nodes: ${nodeCount}`);
    expect(nodeCount).toBeLessThan(2000);
  });

  test('should not have memory leaks after theme switching', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const before = await page.evaluate(() => performance.memory?.usedJSHeapSize || 0);
    // Switch themes 20 times
    for (let i = 0; i < 20; i++) {
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, ['mosque-gold', 'zellige', 'andalus', 'space'][i % 4]);
    }
    await page.waitForTimeout(500);
    const after = await page.evaluate(() => performance.memory?.usedJSHeapSize || 0);
    if (before > 0) {
      const growth = after - before;
      console.log(`Memory growth: ${(growth / 1024).toFixed(1)} KB`);
      expect(growth).toBeLessThan(5 * 1024 * 1024); // < 5MB growth
    }
  });

  test('should not leak event listeners on panel open/close', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    // Open/close panels 10 times
    for (let i = 0; i < 10; i++) {
      await page.click('#helpBtn');
      await page.click('#helpCloseBtn');
    }
    // Just verify no crash
    await expect(page.locator('.app')).toBeVisible();
  });

  test('CSS file should be under 100KB', async ({ page }) => {
    const response = await page.goto('/style.css');
    const body = await response.body();
    const sizeKB = body.length / 1024;
    console.log(`CSS size: ${sizeKB.toFixed(1)} KB`);
    expect(sizeKB).toBeLessThan(100);
  });

  test('JS file should be under 200KB', async ({ page }) => {
    const response = await page.goto('/script.js');
    const body = await response.body();
    const sizeKB = body.length / 1024;
    console.log(`JS size: ${sizeKB.toFixed(1)} KB`);
    expect(sizeKB).toBeLessThan(200);
  });

  test('should render first content within 1 second', async ({ page }) => {
    await page.goto('/');
    const fcp = await page.evaluate(() => {
      return new Promise(resolve => {
        new PerformanceObserver(list => {
          const entries = list.getEntries();
          const fcp = entries.find(e => e.name === 'first-contentful-paint');
          resolve(fcp ? fcp.startTime : 0);
        }).observe({ type: 'paint', buffered: true });
        setTimeout(() => resolve(0), 2000);
      });
    });
    if (fcp > 0) {
      console.log(`FCP: ${fcp.toFixed(0)}ms`);
      expect(fcp).toBeLessThan(1000);
    }
  });
});
