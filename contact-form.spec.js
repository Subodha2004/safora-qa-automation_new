const { test, expect } = require('@playwright/test');

// ── Test 1: Successful form submission ──────────────────────────
test('TC-007: Submit Contact Us form with valid data', async ({ page }) => {
  
  // Go to the Contact Us page
  await page.goto('https://safora.se/en/contact');

  // Fill in the Name field
  await page.fill('input[name="name"]', 'John Doe');

  // Fill in the Email field
  await page.fill('input[name="email"]', 'johndoe@example.com');

  // Fill in the Message field
  await page.fill('textarea[name="message"]', 'I would like to request a product demo.');

  // Click the Submit button
  await page.click('button[type="submit"]');

  // Verify success message appears
  await expect(page.locator('text=Thank you')).toBeVisible({ timeout: 5000 });

});

// ── Test 2: Submit with empty Name ──────────────────────────────
test('TC-008: Show validation error when Name is empty', async ({ page }) => {

  await page.goto('https://safora.se/en/contact');

  // Leave Name empty, fill others
  await page.fill('input[name="email"]', 'johndoe@example.com');
  await page.fill('textarea[name="message"]', 'Test message');

  await page.click('button[type="submit"]');

  // Verify validation error appears
  await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });

});

// ── Test 3: Submit with empty Email ────────────────────────────
test('TC-009: Show validation error when Email is empty', async ({ page }) => {

  await page.goto('https://safora.se/en/contact');

  await page.fill('input[name="name"]', 'John Doe');
  await page.fill('textarea[name="message"]', 'Test message');

  await page.click('button[type="submit"]');

  await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });

});

// ── Test 4: Invalid email format ───────────────────────────────
test('TC-010: Show error for invalid email format', async ({ page }) => {

  await page.goto('https://safora.se/en/contact');

  await page.fill('input[name="name"]', 'John Doe');
  await page.fill('input[name="email"]', 'notanemail');
  await page.fill('textarea[name="message"]', 'Test message');

  await page.click('button[type="submit"]');

  await expect(page.locator('text=valid email')).toBeVisible({ timeout: 3000 });

});

// ── Test 5: All fields empty ───────────────────────────────────
test('TC-012: Show errors when all fields are empty', async ({ page }) => {

  await page.goto('https://safora.se/en/contact');

  await page.click('button[type="submit"]');

  // At least one validation error should appear
  await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });

});
