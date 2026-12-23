# Requirements Traceability Matrix

## A. Application requirements
| Req | Requirement | Test cases | Type |
|---|---|---|---|
| FR01 | A user can log in with valid credentials | TC01 | UI, smoke |
| FR02 | Invalid credentials are rejected | TC02 (3 data sets) | Data-driven |
| FR03 | Pages are protected and sessions are managed | TC03, TC04, TC05 | Session |
| FR04 | A user can search and filter products | TC06, TC07, TC08, DEF-01 | UI |
| FR05 | A user can manage the cart | TC09, TC10, TC11, TC12, DEF-02 | UI |
| FR06 | A user can place an order | TC13, TC14 (4 data sets), DEF-03 | End to end |
| FR07 | A user can view the profile and navigate | TC15, TC16 | UI |
| FR08 | The UI handles server data and errors | TC17, TC18, TC19, TC20 | Mocking |
| FR09 | Products can be managed through the REST API | API01-API07 | API |
| FR10 | The layout looks consistent and is responsive | TC21, TC22, TC23 (3 sizes) | Visual, responsive |

## B. Project brief features
| Feature | Where |
|---|---|
| CSS and XPath locators | pages/*.js |
| Actions | pages/*.js, TC15, TC12 (dialog) |
| Assertions | all tests |
| Auto-waiting, waitForResponse, waitForURL | TC01, TC13, auth.setup.js |
| Navigation | TC16 |
| Hooks, groups, tags | shopping.spec.js, authentication.spec.js |
| Codegen | tests/recorded/ |
| Screenshots, video, HTML report | playwright.config.js |
| Page Object Model (5 pages + navigation bar) | pages/ |
| Built-in and custom fixtures | fixtures/test.js |
| Data-driven testing | data/*.json, TC02, TC14 |
| Authentication and session | auth.setup.js, TC03-TC05 |
| Network interception and mocking | network.spec.js |
| API testing (GET, POST, PUT, PATCH, DELETE) | tests/api/ |
| Visual regression | TC21, TC22 |
| Cross-browser | chromium, firefox, webkit projects |
| Responsive | TC23 |
| CI/CD | .github/workflows/playwright.yml |
| MCP, Planner, Generator, Healer | .vscode/mcp.json, specs/, tests/ai-generated/, tests/healer-demo/ |
