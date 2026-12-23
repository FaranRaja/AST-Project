# ShopEase Playwright Framework: step-by-step guide
Screenshot numbers (S01...) refer to SCREENSHOTS.md.

## 1. Install the tools
1. Node.js LTS from https://nodejs.org
2. VS Code from https://code.visualstudio.com (version 1.105 or newer)
3. Git from https://git-scm.com and a GitHub account
4. In VS Code, install the extensions "Playwright Test for VSCode" and "GitHub Copilot", then sign in.

## 2. Set up the project
1. Unzip the file, then in VS Code choose File > Open Folder > shopease-playwright.
2. Open a terminal (Terminal > New Terminal). On Windows choose "Command Prompt" to avoid PowerShell script errors.
3. Run:

       node -v
       npm -v
       npm install
       npx playwright install

(S01, S02, S03)

## 3. Look at the application
    npm start
Open http://localhost:3000. Login: student@shopease.test / Password123.
Take S04-S07. Then take the code screenshots S08-S15. Press Ctrl+C to stop the app.

## 4. Run the tests
Run these one at a time.

    npm run test:visual:update      (first time only: creates baseline images)   S16
    npm test                        S17
    npm run report                  S21-S25 (press Ctrl+C when finished)
    npm run test:smoke              S18
    npm run test:api                S19
    npm run test:headed             S20

S26: open tests/ui/visual-responsive.spec.js-snapshots.
Each run replaces the previous HTML report, so take S21-S25 before running anything else.

    npm run test:defects            S27   (3 failures are expected)
    npm run report                  S28

## 5. Codegen
Terminal 1:  npm start
Terminal 2:  npx playwright codegen http://localhost:3000 -o tests/recorded/codegen.spec.js
Log in, add a product, open the cart. (S29) Close the browser, then:

    npx playwright test tests/recorded --project=chromium    (S30)

The recording starts logged out, but the tests reuse a saved session. If it fails on the login fields, add this line under the imports and run again:

    test.use({ storageState: { cookies: [], origins: [] } });

## 6. MCP
1. Open .vscode/mcp.json and click "Start" above the "playwright" server. (S31)
2. Open Copilot Chat, choose Agent mode, and send:
   "Use the Playwright MCP server to open http://localhost:3000, log in with student@shopease.test / Password123, add a product to the cart and tell me what you see." (S32)
Keep `npm start` running.

## 7. AI agents
    npx playwright init-agents --loop=vscode --project=chromium      (S33)
Restart VS Code. In Copilot Chat, pick the agent from the mode list.

Planner (S34, S35):
"Create a test plan for the cart and checkout of this app. Use tests/seed.spec.js as the seed. Save it to specs/cart-checkout.md."

Generator (S36, S37):
"Generate Playwright tests for the first three scenarios in specs/cart-checkout.md and save them in tests/ai-generated/."

    npx playwright test tests/ai-generated --project=chromium

Healer (S38-S40). First show the failure:

    npx playwright test tests/healer-demo --project=chromium

Then ask the healer:
"Fix the failing test in tests/healer-demo/broken.spec.js."
Run the same command again.

Note the time each agent took, and anything you had to correct by hand. This is needed for the manual vs AI comparison.

## 8. GitHub and CI/CD
Create an empty repository on GitHub (no README), then:

    git init
    git add .
    git commit -m "Add Playwright automation framework"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/shopease-playwright.git
    git push -u origin main

For a meaningful history, commit again after steps 5 and 7:

    git add .
    git commit -m "Add codegen and AI agent tests"
    git push

Open the Actions tab and wait for the run. (S41-S44)
CI skips visual, defect and healer tests on purpose.

## Troubleshooting
- Port 3000 in use: close the other terminal running the app.
- Visual test fails after a UI change: run `npm run test:visual:update`.
- Anything else: send me the full terminal output.
