
# 🧪 Safora QA Automation — Contact Us Form

Automated UI tests for the Safora website Contact Us form using Playwright and JavaScript. Covers valid submission and form validation scenarios.

## 📋 Test Cases Covered

| Test Case | Description | Type |
|---|---|---|
| TC-007 | Submit form with all valid fields | Positive |
| TC-008 | Submit form with Name field empty | Negative |
| TC-009 | Submit form with Email field empty | Negative |
| TC-010 | Submit form with invalid email format | Negative |
| TC-012 | Submit form with all fields empty | Negative |


## 🛠️ Tech Stack

- **Framework:** Playwright
- **Language:** JavaScript (Node.js)
- **Browsers:** Chromium, Firefox, WebKit


## ⚙️ Prerequisites

Make sure you have the following installed before running the tests:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Git](https://git-scm.com/)

Verify installation:
```bash
node --version
npm --version
```

## 🚀 How to Run

### Step 1 — Clone the repository
```bash
git clone https://github.com/YOURUSERNAME/safora-qa-automation.git
cd safora-qa-automation
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Install Playwright browsers
```bash
npx playwright install
```

### Step 4 — Run the tests

Run all tests (headless mode):
```bash
npx playwright test contact-form.spec.js
```

Run with browser visible:
```bash
npx playwright test contact-form.spec.js --headed
```

Run a specific test case:
```bash
npx playwright test contact-form.spec.js -g "TC-007"
```

### Step 5 — View the test report
```bash
npx playwright show-report
```
This opens an HTML report in your browser showing pass/fail results with screenshots.

---

## 📁 Project Structure

```
safora-qa-automation/
│
├── contact-form.spec.js   # All test cases
├── package.json           # Project dependencies
├── .gitignore             # Ignores node_modules
└── README.md              # This file
```

## 🖥️ Test Environment

| Component | Details |
|---|---|
| OS | Windows 11 / macOS |
| Browsers | Chrome, Firefox, Edge, Safari |
| Mobile | Samsung Galaxy A55 (Android) |
| Target URL | https://safora.se/en/ |


## ⚠️ Notes

- If any test fails due to selector mismatch, inspect the live form on safora.se using Chrome DevTools (F12) and update the selectors in `contact-form.spec.js` accordingly.
- Tests are designed to match the live website behavior — results may vary if the website is updated.


