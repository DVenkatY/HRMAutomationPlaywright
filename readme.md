# HRM Automation with Playwright

Playwright and TypeScript automation project for employee workflows in OrangeHRM.

## Prerequisites

- Node.js 20 or later
- npm

## Setup

Install project dependencies:

```powershell
npm install
```

Install the Chromium browser used by Playwright:

```powershell
npx playwright install chromium
```

Create a local environment file:

```powershell
Copy-Item .env.example .env
```

The default values target the public OrangeHRM demo:

| Variable | Default |
| --- | --- |
| `HRM_BASE_URL` | `https://opensource-demo.orangehrmlive.com` |
| `HRM_USERNAME` | `Admin` |
| `HRM_PASSWORD` | `admin123` |

Update these values in `.env` when targeting a different OrangeHRM instance.

## Run Tests

Run all tests:

```powershell
npm test
```

Run tests in headed Chromium:

```powershell
npm run test:headed
```

Run the TypeScript build:

```powershell
npm run build
```

Open the HTML report:

```powershell
npm run test:report
```

## Project Structure

- `src/config/` - Environment configuration
- `src/fixtures/` - Shared Playwright fixtures
- `src/pages/` - Page object models
- `src/test/` - Playwright test specifications
- `src/utilities/` - Test helpers
- `testdata.csv` - CSV test data
- `playwright.config.ts` - Playwright configuration

## Test Reports and Artifacts

Playwright writes HTML reports to `playwright-report/` and stores failure traces,
screenshots, and videos under `test-results/`. These generated folders are
excluded from Git.
