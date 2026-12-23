# Screenshot checklist
Save each image with the name shown (for example S01.png). Capture the whole window so the command or title is visible.

## Setup
- S01 Terminal: `node -v` and `npm -v`
- S02 Terminal: `npm install` and `npx playwright install` finished
- S03 VS Code: project folder tree expanded

## Application (run `npm start`, open http://localhost:3000)
- S04 Login page
- S05 Products page
- S06 Cart with one item
- S07 Order placed message

## Code (VS Code)
- S08 pages/LoginPage.js (CSS and XPath locators)
- S09 pages/CartPage.js (actions)
- S10 fixtures/test.js (custom fixtures)
- S11 tests/ui/shopping.spec.js top part (hooks, groups, tags)
- S12 data/users.json and data/checkout.json
- S13 tests/ui/network.spec.js
- S14 tests/api/products.api.spec.js
- S15 playwright.config.js

## Execution
- S16 `npm run test:visual:update` result
- S17 `npm test` terminal summary (all browsers)
- S18 `npm run test:smoke` result
- S19 `npm run test:api` result (status codes visible)
- S20 `npm run test:headed` with the browser visible
- S21 HTML report overview (`npm run report`)
- S22 HTML report: TC13 opened, showing steps, screenshot and video
- S23 HTML report: an API test with its response attachment
- S24 HTML report: filtered to Firefox or WebKit
- S25 HTML report: TC23 mobile screenshot
- S26 Visual baseline images (the -snapshots folder)
- S27 `npm run test:defects` terminal (3 failures)
- S28 HTML report: DEF-02 with its failure screenshot

## Codegen
- S29 Codegen browser and Inspector while recording
- S30 Saved codegen.spec.js and its passing run

## AI
- S31 MCP server "playwright" running in VS Code
- S32 Copilot Chat using MCP to open and test the app
- S33 Terminal: `init-agents` output
- S34 Planner prompt and reply
- S35 Generated plan in specs/
- S36 Generator prompt and reply
- S37 Generated test file and its passing run
- S38 Healer demo FAILING (before)
- S39 Healer prompt and reply
- S40 The changed line and the passing run (after)

## GitHub
- S41 Repository home page
- S42 Commit history
- S43 Actions tab with a green run
- S44 Run details with the playwright-report artifact

## Also send as files or text
- The generated test file(s) and plan from specs/
- codegen.spec.js
- Your GitHub repository link
