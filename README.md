# Playwright UI & API Automation Suite

![Playwright Tests](https://github.com/mehruu66/playwright-ui-api-tests/actions/workflows/playwright.yml/badge.svg)

End-to-end UI and REST API test automation suite built with **Playwright** and **TypeScript**, running automatically via **GitHub Actions** CI.

## Test Coverage
* **UI Automation (`tests/login-ui.spec.ts`):** Authentication flow validation, URL/DOM assertions, and locked-user error handling.
* **API Automation (`tests/users-api.spec.ts`):** RESTful `GET` and `POST` endpoint testing with HTTP status and JSON payload assertions.

## Tech Stack
* **Framework:** Playwright Test (`@playwright/test`)
* **Language:** TypeScript
* **CI/CD:** GitHub Actions (Headless Chromium)

## Run Locally
```bash
npm install
npx playwright install
npx playwright test
