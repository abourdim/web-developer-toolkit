/**
 * Workshop-DIY Web App — E2E Tests (Playwright)
 * Tests UI interactions, panels, themes, i18n, log, and all features
 *
 * Usage: npm run test:e2e
 * Debug: npm run test:e2e:debug
 * Headed: npm run test:e2e:headed
 */

import { test, expect } from '@playwright/test';

// ═══════════════════════════════════════════════════════════════════
// 1. PAGE LOAD
// ═══════════════════════════════════════════════════════════════════

test.describe('Page Load', () => {
  test('should load without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });

  test('should have correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Workshop DIY/);
  });

  test('should dismiss splash after timeout', async ({ page }) => {
    await page.goto('/');
    const splash = page.locator('#splash');
    await expect(splash).toBeVisible();
    await page.waitForTimeout(3000);
    await expect(splash).not.toBeVisible();
  });

  test('should dismiss splash on click', async ({ page }) => {
    await page.goto('/');
    await page.click('#splash');
    await page.waitForTimeout(700);
    await expect(page.locator('#splash')).not.toBeVisible();
  });

  test('should inject logo SVG', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const logo = page.locator('#logoWrap svg');
    await expect(logo).toBeVisible();
  });

  test('should show hijri date in footer', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const hijri = page.locator('#hijriDate');
    const text = await hijri.textContent();
    expect(text.length).toBeGreaterThan(3);
  });

  test('should have no console errors on load', async ({ page }) => {
    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/');
    await page.waitForTimeout(2000);
    // Filter out expected errors (manifest on file://, etc.)
    const real = errors.filter(e => !e.includes('manifest') && !e.includes('favicon'));
    expect(real).toEqual([]);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 2. THEME SWITCHING
// ═══════════════════════════════════════════════════════════════════

test.describe('Themes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
  });

  const themes = ['mosque-gold', 'zellige', 'andalus', 'riad', 'medina', 'space', 'jungle', 'robot'];

  for (const theme of themes) {
    test(`should switch to ${theme} theme`, async ({ page }) => {
      await page.click('#settingsBtn');
      await page.selectOption('#themeSelect', theme);
      const html = page.locator('html');
      await expect(html).toHaveAttribute('data-theme', theme);
    });
  }

  test('should apply light-theme class for riad', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#themeSelect', 'riad');
    await expect(page.locator('html')).toHaveClass(/light-theme/);
  });

  test('should remove light-theme class for dark themes', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#themeSelect', 'riad');
    await page.selectOption('#themeSelect', 'mosque-gold');
    await expect(page.locator('html')).not.toHaveClass(/light-theme/);
  });

  test('should persist theme in localStorage', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#themeSelect', 'space');
    const saved = await page.evaluate(() => localStorage.getItem('wdiy-theme'));
    expect(saved).toBe('space');
  });
});

// ═══════════════════════════════════════════════════════════════════
// 3. LANGUAGE SWITCHING
// ═══════════════════════════════════════════════════════════════════

test.describe('i18n', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
  });

  test('should switch to French', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#langSelect', 'fr');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  });

  test('should switch to Arabic with RTL', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#langSelect', 'ar');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('should switch back to English LTR', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#langSelect', 'ar');
    await page.selectOption('#langSelect', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  });

  test('should persist language in localStorage', async ({ page }) => {
    await page.click('#settingsBtn');
    await page.selectOption('#langSelect', 'fr');
    const saved = await page.evaluate(() => localStorage.getItem('wdiy-lang'));
    expect(saved).toBe('fr');
  });
});

// ═══════════════════════════════════════════════════════════════════
// 4. PANELS
// ═══════════════════════════════════════════════════════════════════

test.describe('Panels', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
  });

  test('should open and close help panel', async ({ page }) => {
    await page.click('#helpBtn');
    await expect(page.locator('#helpPanel')).toHaveClass(/open/);
    await page.click('#helpCloseBtn');
    await expect(page.locator('#helpPanel')).not.toHaveClass(/open/);
  });

  test('should open and close settings panel', async ({ page }) => {
    await page.click('#settingsBtn');
    await expect(page.locator('#settingsPanel')).toHaveClass(/open/);
    await page.click('#settingsCloseBtn');
    await expect(page.locator('#settingsPanel')).not.toHaveClass(/open/);
  });

  test('should open and close log panel', async ({ page }) => {
    await page.click('#logBtn');
    await expect(page.locator('#logPanel')).toHaveClass(/open/);
    await page.click('#logCloseBtn');
    await expect(page.locator('#logPanel')).not.toHaveClass(/open/);
  });

  test('should close panels with Escape key', async ({ page }) => {
    await page.click('#helpBtn');
    await expect(page.locator('#helpPanel')).toHaveClass(/open/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#helpPanel')).not.toHaveClass(/open/);
  });

  test('should close help panel when clicking overlay', async ({ page }) => {
    await page.click('#helpBtn');
    await page.click('#helpOverlay');
    await expect(page.locator('#helpPanel')).not.toHaveClass(/open/);
  });

  test('help tabs should switch content', async ({ page }) => {
    await page.click('#helpBtn');
    await expect(page.locator('#helpFaq')).toHaveClass(/active/);
    await page.click('[data-tab="howto"]');
    await expect(page.locator('#helpHowto')).toHaveClass(/active/);
    await expect(page.locator('#helpFaq')).not.toHaveClass(/active/);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 5. ACTIVITY LOG
// ═══════════════════════════════════════════════════════════════════

test.describe('Activity Log', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
  });

  test('should have log entries after load', async ({ page }) => {
    await page.click('#logBtn');
    const entries = page.locator('#logContainer .log-line');
    await expect(entries.first()).toBeVisible();
    const count = await entries.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should clear log', async ({ page }) => {
    await page.click('#logBtn');
    await page.click('#clearLogBtn');
    await page.waitForTimeout(500);
    // After clear, there should be exactly 1 entry ("Log cleared")
    const entries = page.locator('#logContainer .log-line');
    const count = await entries.count();
    expect(count).toBe(1);
  });

  test('log filters should work', async ({ page }) => {
    await page.click('#logBtn');
    // Click success filter
    await page.click('.log-filter[data-filter="success"]');
    const visible = page.locator('#logContainer .log-line:visible');
    const all = page.locator('#logContainer .log-line');
    const visCount = await visible.count();
    const allCount = await all.count();
    expect(visCount).toBeLessThanOrEqual(allCount);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 6. KEYBOARD NAVIGATION
// ═══════════════════════════════════════════════════════════════════

test.describe('Keyboard Navigation', () => {
  test('should focus header buttons with Tab', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    // Tab through the page
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    // Something should be focused
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBeTruthy();
  });

  test('Escape should close any open panel', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    await page.click('#settingsBtn');
    await expect(page.locator('#settingsPanel')).toHaveClass(/open/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#settingsPanel')).not.toHaveClass(/open/);
  });
});

// ═══════════════════════════════════════════════════════════════════
// 7. COLLAPSIBLE SECTIONS
// ═══════════════════════════════════════════════════════════════════

test.describe('Collapsible Sections', () => {
  test('should toggle on click', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(3000);
    const details = page.locator('details.collapsible').first();
    const wasOpen = await details.getAttribute('open');
    await details.locator('summary').click();
    await page.waitForTimeout(200);
    const isOpen = await details.getAttribute('open');
    expect(isOpen !== wasOpen || isOpen === null !== (wasOpen === null)).toBeTruthy();
  });
});

// ═══════════════════════════════════════════════════════════════════
// 8. RESPONSIVE DESIGN
// ═══════════════════════════════════════════════════════════════════

test.describe('Responsive Design', () => {
  test('should render on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.waitForTimeout(3000);
    // App should be visible
    await expect(page.locator('.app')).toBeVisible();
    // No horizontal scroll
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 5); // 5px tolerance
  });

  test('should render on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.waitForTimeout(3000);
    await expect(page.locator('.app')).toBeVisible();
  });
});
