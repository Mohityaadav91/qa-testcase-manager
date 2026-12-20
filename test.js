const assert = require("node:assert/strict");
const { validateTestCase, filterTestCases, summarize, toCsv } = require("./app-logic");

const cases = [
  { id: "TC-001", title: "Valid login", module: "Auth", priority: "Critical", status: "Passed", steps: "Login", expected: "Dashboard" },
  { id: "TC-002", title: "Wrong password", module: "Auth", priority: "High", status: "Failed", steps: "Login", expected: "Error" },
  { id: "TC-003", title: "Search watch", module: "Search", priority: "Medium", status: "Not Run", steps: "Search", expected: "Results" },
];

assert.deepEqual(validateTestCase(cases[0]), []);
assert.ok(validateTestCase({ title: "", module: "", status: "Done", priority: "Urgent" }).length >= 4);
assert.equal(filterTestCases(cases, { query: "login" }).length, 2);
assert.equal(filterTestCases(cases, { status: "Failed", priority: "High" }).length, 1);
assert.deepEqual(summarize(cases), { total: 3, passed: 1, failed: 1, blocked: 0, notRun: 1, passRate: 50 });
assert.ok(toCsv(cases).startsWith('"ID","Title","Module"'));
assert.ok(toCsv(cases).includes('"TC-002","Wrong password"'));

console.log("QA Test Case Manager tests passed: validation, filters, summary, and CSV export.");
