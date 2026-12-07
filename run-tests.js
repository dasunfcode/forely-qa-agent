// run-tests.js – runs tests.md with an AI agent and prints a PASS/FAIL table.
// Usage:  node run-tests.js            (all tests)
//         node run-tests.js TC-03      (one test)
// Needs FORELY_EMAIL and FORELY_PASSWORD (a TEST account), read from .env.

const { spawnSync } = require("child_process");
const fs = require("fs");

if (fs.existsSync(".env")) process.loadEnvFile(".env");

const email = process.env.FORELY_EMAIL;
const password = process.env.FORELY_PASSWORD;
if (!email || !password) {
  console.error("Set FORELY_EMAIL and FORELY_PASSWORD first (use a test account).");
  process.exit(2);
}

const only = process.argv[2]; // optional test id
fs.mkdirSync("screenshots", { recursive: true });
if (fs.existsSync("results.json")) fs.unlinkSync("results.json");

const prompt = `
You are a QA tester. Read tests.md and follow its rules exactly.
Run ${only ? "ONLY test " + only : "every test case, in order"} using the browser tools.
Test account: email "${email}", password "${password}".
Do not guess results: actually perform the steps and look at the page.
When finished, write results.json as a JSON array:
[{"id":"TC-01","title":"...","status":"PASS" or "FAIL","actual":"what you saw","screenshot":"path or null"}]
`;

console.log("🤖 Agent is testing… (a browser window will open)\n");
const run = spawnSync(
  "claude",
  // The prompt goes in via stdin: on Windows, cmd.exe would cut a multi-line argument at the first newline.
  ["-p", "--mcp-config", "mcp.json", "--allowedTools", "mcp__playwright,Read,Write"],
  { input: prompt, stdio: ["pipe", "inherit", "inherit"], shell: process.platform === "win32" }
);
if (run.error) console.error("Failed to start claude:", run.error.message);

if (!fs.existsSync("results.json")) {
  console.error("\n❌ No results.json was produced. Check the agent output above.");
  process.exit(1);
}

const results = JSON.parse(fs.readFileSync("results.json", "utf8"));
console.log("\n===== RESULTS =====");
for (const r of results) {
  console.log(`${r.status === "PASS" ? "✅" : "❌"} ${r.id}  ${r.title}`);
  if (r.status !== "PASS") console.log(`     ↳ ${r.actual}`);
}
const failed = results.filter(r => r.status !== "PASS").length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0); // non-zero exit = pipeline goes red
