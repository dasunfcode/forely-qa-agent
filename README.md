# forely-agent-tests

Automated browser tests for the **Forely** web app, run by an AI agent.

Most test suites need code for every click. Here, the tests are written in plain English in [tests.md](tests.md). An AI agent (Claude) reads them, opens a real browser, does each step, and reports whether it passed or failed.

## What it does

1. `run-tests.js` reads your test account details from `.env`.
2. It starts Claude and gives it a browser through Playwright.
3. Claude follows the steps in `tests.md` on the Forely site.
4. Claude writes the results to `results.json` and saves a screenshot of each failed test in `screenshots/`.
5. The script prints a PASS/FAIL table. It exits with code `1` if any test fails, so a CI pipeline goes red.

The current tests cover the login flow: the login page, Microsoft SSO, a wrong password, a valid login, the dashboard, logout and session handling.

## Tech used

| Tool | What it is used for |
|------|--------------------|
| [Node.js](https://nodejs.org) (v20.12 or later) | Runs `run-tests.js` |
| [Claude Code](https://claude.com/claude-code) CLI | The AI agent that carries out the tests |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Gives the agent a Chromium browser to control (set up in `mcp.json`) |
| Markdown | The format the tests are written in (`tests.md`) |

## Project files

```
tests.md       The test cases and the rules the agent follows
run-tests.js   Starts the agent and prints the results
mcp.json       Connects the agent to the Playwright browser
.env           Your test account details (you create this; it is not committed)
```

## Getting started

**1. Install what you need**

- Node.js 20.12 or later
- Claude Code, signed in: `npm install -g @anthropic-ai/claude-code`, then run `claude` once to log in

**2. Get the code and install packages**

```bash
git clone <repo-url>
cd forely-agent-tests
npm install
```

**3. Add a test account**

Create a file called `.env` in the project folder:

```
FORELY_EMAIL=your-test-account@example.com
FORELY_PASSWORD=your-test-password
```

Use a **test account only**, never a real user's account. `.env` is in `.gitignore`, so it will not be committed.

**4. Run the tests**

```bash
node run-tests.js          # run all tests
node run-tests.js TC-03    # run one test
```

A browser window opens while the agent works. Results are printed at the end.

## How to contribute

### Add a new test

Open [tests.md](tests.md) and add a section at the end in the same format:

```markdown
## TC-09 Short name of the test

### Steps

1. Open `/login`.
2. Click **Some button**.

### Expected

- What the user should see.
- What should not happen.
```

Tips for writing tests:

- Give each test the next free ID (`TC-09`, `TC-10`, ...).
- Write steps the way you would explain them to a person: what to open, what to click, what to type.
- Describe the expected result in terms of what the user can see on the page.
- Run only your new test first: `node run-tests.js TC-09`.

### Change the agent's rules

The **Rules for the agent** and **Agent Evaluation Rules** sections at the top and bottom of `tests.md` apply to every test. Change them only if the change should affect all tests.

### Send your change

1. Create a branch: `git checkout -b add-tc-09-profile-page`
2. Make your change and run the tests.
3. Commit and push, then open a pull request.
4. Never commit `.env`, `results.json` or `screenshots/`.
