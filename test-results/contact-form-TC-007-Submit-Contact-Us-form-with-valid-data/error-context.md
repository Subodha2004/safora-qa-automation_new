# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: contact-form.spec.js >> TC-007: Submit Contact Us form with valid data
- Location: contact-form.spec.js:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('input[name="name"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic "Language switcher" [ref=e3]:
      - button "EN" [ref=e4] [cursor=pointer]
      - button "SV" [ref=e5] [cursor=pointer]
    - main [ref=e6]:
      - generic [ref=e9]:
        - heading "404" [level=1] [ref=e10]
        - 'heading "Safety Protocol: Page Not Located" [level=2] [ref=e11]'
        - paragraph [ref=e12]: The safety management module you are looking for has been moved, archived, or never existed in the current version of the platform.
        - link "Back to Safety (Home)" [ref=e13] [cursor=pointer]:
          - /url: /index.html
  - generic:
    - generic: 👋 Chat with us!
  - button "Chat 1" [ref=e14] [cursor=pointer]:
    - img "Chat" [ref=e16]
    - img [ref=e19]
    - generic [ref=e21]: "1"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | // ── Test 1: Successful form submission ──────────────────────────
  4  | test('TC-007: Submit Contact Us form with valid data', async ({ page }) => {
  5  |   
  6  |   // Go to the Contact Us page
  7  |   await page.goto('https://safora.se/en/contact');
  8  | 
  9  |   // Fill in the Name field
> 10 |   await page.fill('input[name="name"]', 'John Doe');
     |              ^ Error: page.fill: Test timeout of 30000ms exceeded.
  11 | 
  12 |   // Fill in the Email field
  13 |   await page.fill('input[name="email"]', 'johndoe@example.com');
  14 | 
  15 |   // Fill in the Message field
  16 |   await page.fill('textarea[name="message"]', 'I would like to request a product demo.');
  17 | 
  18 |   // Click the Submit button
  19 |   await page.click('button[type="submit"]');
  20 | 
  21 |   // Verify success message appears
  22 |   await expect(page.locator('text=Thank you')).toBeVisible({ timeout: 5000 });
  23 | 
  24 | });
  25 | 
  26 | // ── Test 2: Submit with empty Name ──────────────────────────────
  27 | test('TC-008: Show validation error when Name is empty', async ({ page }) => {
  28 | 
  29 |   await page.goto('https://safora.se/en/contact');
  30 | 
  31 |   // Leave Name empty, fill others
  32 |   await page.fill('input[name="email"]', 'johndoe@example.com');
  33 |   await page.fill('textarea[name="message"]', 'Test message');
  34 | 
  35 |   await page.click('button[type="submit"]');
  36 | 
  37 |   // Verify validation error appears
  38 |   await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });
  39 | 
  40 | });
  41 | 
  42 | // ── Test 3: Submit with empty Email ────────────────────────────
  43 | test('TC-009: Show validation error when Email is empty', async ({ page }) => {
  44 | 
  45 |   await page.goto('https://safora.se/en/contact');
  46 | 
  47 |   await page.fill('input[name="name"]', 'John Doe');
  48 |   await page.fill('textarea[name="message"]', 'Test message');
  49 | 
  50 |   await page.click('button[type="submit"]');
  51 | 
  52 |   await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });
  53 | 
  54 | });
  55 | 
  56 | // ── Test 4: Invalid email format ───────────────────────────────
  57 | test('TC-010: Show error for invalid email format', async ({ page }) => {
  58 | 
  59 |   await page.goto('https://safora.se/en/contact');
  60 | 
  61 |   await page.fill('input[name="name"]', 'John Doe');
  62 |   await page.fill('input[name="email"]', 'notanemail');
  63 |   await page.fill('textarea[name="message"]', 'Test message');
  64 | 
  65 |   await page.click('button[type="submit"]');
  66 | 
  67 |   await expect(page.locator('text=valid email')).toBeVisible({ timeout: 3000 });
  68 | 
  69 | });
  70 | 
  71 | // ── Test 5: All fields empty ───────────────────────────────────
  72 | test('TC-012: Show errors when all fields are empty', async ({ page }) => {
  73 | 
  74 |   await page.goto('https://safora.se/en/contact');
  75 | 
  76 |   await page.click('button[type="submit"]');
  77 | 
  78 |   // At least one validation error should appear
  79 |   await expect(page.locator('text=required')).toBeVisible({ timeout: 3000 });
  80 | 
  81 | });
  82 | 
```