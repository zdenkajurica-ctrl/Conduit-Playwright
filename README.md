# Conduit App Test Automation Suite

An automated End-to-End (E2E) testing framework for the [Bondar Academy Conduit App](https://github.com/Bondar-Academy/conduit-frontend), built using JavaScript and Playwright. This suite tests a realistic, full-featured Medium.com clone, validating user authentication, global feeds, article creation (CRUD), tags, comments and favorites.

## Key Coverage Areas
* **Authentication:** User signup, login verification.
* **Article Management (CRUD):** Creating, reading, updating, and deleting articles via the UI and via API calls.
* **Social & Interactivity:** Testing global/personal feeds, liking/favoriting articles, and posting comments on articles.

## Tech Stack
* **Test Runner / Framework:** [Playwright](https://playwright.dev/) (JavaScript)
* **Target Application:** Angular single-page Conduit application
* **IDE Tools:** VS Code with [Playwright Test extension](https://playwright.dev/)

## Getting Started

Follow these steps to configure your local setup and execute the tests.

### 1. Prerequisites
Ensure you have the [Node.js](https://nodejs.org) LTS version installed (version 20+ recommended).

### 2. Installation
Clone your repository and install the project dependencies:
```bash
# Clone the repository
git clone https://github.com

# Move into the project directory
cd your-repo-name

# Install Node dependencies
npm install
```

### 3. Environment Configuration
If your tests interact with a private backend instance or mock servers, make sure you configure your credentials:
1. Create a `.env` file in the root directory.
2. Fill it out based on your specific Bondar Academy assignments (e.g., `USERNAME`, `PASSWORD`).

---

## Running the Tests

You can execute your Playwright tests using standard command-line flags.

### Run All Tests (Headless Mode)
Runs your entire suite in the background across all configured browsers:
```bash
npx playwright test
```

### Run with interactive UI Mode (Recommended)
Opens the interactive Playwright test explorer to visually step through actions, debug locators, and view time-travel traces:
```bash
npx playwright test --ui
```
