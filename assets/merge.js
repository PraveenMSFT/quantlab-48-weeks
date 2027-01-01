"use strict";

// Keep backup validation and conflict resolution independent of storage and the DOM.
(() => {
  const COURSE = "quantlab-48-weeks:v1";
  const START = "2027-01-04";
  const WEEK_COUNT = 48;
  const CHECKS = ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "lab"];

  function empty() {
    return {
      course: COURSE,
      start: START,
      weeks: Array.from({ length: WEEK_COUNT }, () => ({
        checks: Array(CHECKS.length).fill(false),
        notes: ""
      }))
    };
  }

  function monday(value) {
    if (typeof value !== "string" || !/^[1-9]\d{3}-\d\d-\d\d$/.test(value)) return false;
    const date = new Date(value + "T00:00Z");
    return date.getUTCDay() === 1 && date.toISOString().slice(0, 10) === value;
  }

  // Return a detached copy with only the v1 progress fields. Account information
  // and session metadata must never follow a backup into another account.
  function validate(data) {
    if (data?.course !== COURSE || !monday(data.start) ||
        !Array.isArray(data.weeks) || data.weeks.length !== WEEK_COUNT) {
      throw new Error("This is not a QuantLab backup.");
    }
    const weeks = Array.from(data.weeks, week => {
      if (!Array.isArray(week?.checks) || week.checks.length !== CHECKS.length ||
          CHECKS.some((_, i) => typeof week.checks[i] !== "boolean") ||
          typeof week.notes !== "string" || week.notes.length > 10000) {
        throw new Error("The backup contains an invalid week.");
      }
      return { checks: week.checks.slice(), notes: week.notes };
    });
    return { course: COURSE, start: data.start, weeks };
  }

  // Compare validated progress semantically. JSONB can reorder object keys.
  function equal(a, b) {
    return a === b || Boolean(a && b && a.course === b.course && a.start === b.start &&
      a.weeks.length === b.weeks.length && a.weeks.every((week, i) =>
        week.notes === b.weeks[i].notes &&
        week.checks.every((checked, j) => checked === b.weeks[i].checks[j])));
  }

  const baseline = empty();
  function isEmpty(data) {
    return equal(data, baseline);
  }

  // Inputs are validated snapshots. Compare with the last common revision so
  // that an intentional uncheck or cleared note survives a concurrent edit.
  function threeWay(base, local, remote, prefer = "local") {
    const conflicts = [];
    function pick(before, here, there, label) {
      if (here === there || there === before) return here;
      if (here === before) return there;
      conflicts.push(label);
      return prefer === "remote" ? there : here;
    }
    const start = pick(base.start, local.start, remote.start, "Course start date");
    const weeks = base.weeks.map((week, i) => {
      const here = local.weeks[i];
      const there = remote.weeks[i];
      const label = "Week " + String(i + 1).padStart(2, "0");
      const checks = week.checks.map((before, j) =>
        pick(before, here.checks[j], there.checks[j], label + " " + CHECKS[j]));
      const notes = pick(week.notes, here.notes, there.notes, label + " notes");
      return { checks, notes };
    });
    return { data: { course: COURSE, start, weeks }, conflicts };
  }

  const api = Object.freeze({ empty, validate, equal, isEmpty, threeWay });
  if (typeof window !== "undefined") window.QuantMerge = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
