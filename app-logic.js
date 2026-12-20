(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.QaManagerLogic = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  const STATUSES = ["Not Run", "Passed", "Failed", "Blocked"];
  const PRIORITIES = ["Low", "Medium", "High", "Critical"];

  // Keep the form honest: a case without a title or module is hard to use later.
  function validateTestCase(input) {
    const errors = [];
    if (!input.title || !input.title.trim()) errors.push("Title is required.");
    if (!input.module || !input.module.trim()) errors.push("Module is required.");
    if (!STATUSES.includes(input.status)) errors.push("Choose a valid status.");
    if (!PRIORITIES.includes(input.priority)) errors.push("Choose a valid priority.");
    return errors;
  }

  function filterTestCases(cases, filters = {}) {
    const query = (filters.query || "").trim().toLowerCase();
    return cases.filter((item) => {
      const matchesQuery = !query || [item.title, item.module, item.steps, item.expected]
        .join(" ").toLowerCase().includes(query);
      const matchesStatus = !filters.status || filters.status === "All" || item.status === filters.status;
      const matchesPriority = !filters.priority || filters.priority === "All" || item.priority === filters.priority;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }

  function summarize(cases) {
    const summary = { total: cases.length, passed: 0, failed: 0, blocked: 0, notRun: 0, passRate: 0 };
    for (const item of cases) {
      if (item.status === "Passed") summary.passed++;
      else if (item.status === "Failed") summary.failed++;
      else if (item.status === "Blocked") summary.blocked++;
      else summary.notRun++;
    }
    // Pass rate is based on executed cases, not cases still waiting to run.
    const executed = summary.passed + summary.failed + summary.blocked;
    summary.passRate = executed ? Math.round((summary.passed / executed) * 100) : 0;
    return summary;
  }

  function toCsv(cases) {
    const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const rows = [["ID", "Title", "Module", "Priority", "Status", "Steps", "Expected Result"]];
    for (const item of cases) {
      rows.push([item.id, item.title, item.module, item.priority, item.status, item.steps, item.expected]);
    }
    return rows.map((row) => row.map(escape).join(",")).join("\n");
  }

  return { STATUSES, PRIORITIES, validateTestCase, filterTestCases, summarize, toCsv };
});
