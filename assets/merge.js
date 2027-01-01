"use strict";

// Keep backup validation and conflict resolution independent of storage and the DOM.
(() => {
  const COURSE = "quantlab-48-weeks:v1";
  const START = "2027-01-04";
  // Only append slots. Calendar order lives in course.js and must never index progress.
  const extraIDs = ["03A","04A","05A","06A","06B","10A","14A","18A",
    "22A","24A","27A","28A","28B","29A","30A","41A"];
  const WEEK_COUNT = 48 + extraIDs.length;
  const weekID = n => n <= 48 ? String(n).padStart(2,"0") : extraIDs[n-49];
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
        !Array.isArray(data.weeks) || ![48,WEEK_COUNT].includes(data.weeks.length)) {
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
    // Upgrading a backup or loading an existing account is a read-only operation.
    // A write is made only when the learner edits or confirms a restore.
    if (weeks.length === 48) weeks.push(...empty().weeks.slice(48));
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
      const label = "Week " + weekID(i+1);
      const checks = week.checks.map((before, j) =>
        pick(before, here.checks[j], there.checks[j], label + " " + CHECKS[j]));
      const notes = pick(week.notes, here.notes, there.notes, label + " notes");
      return { checks, notes };
    });
    return { data: { course: COURSE, start, weeks }, conflicts };
  }

  const api = Object.freeze({ empty, validate, equal, isEmpty, threeWay, weekID });
  if (typeof window !== "undefined") window.QuantMerge = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
