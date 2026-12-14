const { test } = require("node:test");
const assert = require("node:assert/strict");
const { buildWeek, buildSuggestions } = require("../../Frontend/planner.js");

// Week of Mon 2026-12-07 through Sun 2026-12-13.
const sunday = new Date(2026, 11, 13);
const wednesday = new Date(2026, 11, 9);

function assignment(id, title, due_date, estimated_hours, completed = 0) {
  return { id, title, due_date, estimated_hours, completed };
}

test("the week runs Monday to Sunday and sums open hours per due date", () => {
  const week = buildWeek([
    assignment(1, "Essay", "2026-12-09", 2.5),
    assignment(2, "Lab", "2026-12-09", 2),
    assignment(3, "Done", "2026-12-09", 5, 1)
  ], wednesday);

  assert.deepEqual(week.map((day) => day.key), [
    "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10",
    "2026-12-11", "2026-12-12", "2026-12-13"
  ]);
  assert.equal(week[2].hours, 4.5);
  assert.equal(week[2].overloaded, true);
  assert.equal(week[1].overloaded, false);
});

test("suggestions never point to a day that has already passed", () => {
  const assignments = [assignment(1, "Paper", "2026-12-20", 2)];
  const week = buildWeek(assignments, sunday);

  const [suggestion] = buildSuggestions(assignments, week, sunday);

  // Before the fix this was Mon 2026-12-07, six days in the past.
  assert.equal(suggestion.day.key, "2026-12-13");
});

test("suggestions pick the lightest remaining day before the due date", () => {
  const assignments = [
    assignment(1, "Heavy", "2026-12-10", 2),
    assignment(2, "Quiz", "2026-12-12", 1)
  ];
  const week = buildWeek(assignments, wednesday);

  const suggestions = buildSuggestions(assignments, week, wednesday);
  const quiz = suggestions.find((item) => item.assignment.title === "Quiz");

  // Mon and Tue are free but already past; Thu has 2h; Wed and Fri are free.
  assert.equal(quiz.day.key, "2026-12-09");
});

test("an assignment due today has no study day and should be prioritized", () => {
  const assignments = [assignment(1, "Due Today", "2026-12-13", 1)];
  const week = buildWeek(assignments, sunday);

  const [suggestion] = buildSuggestions(assignments, week, sunday);

  assert.equal(suggestion.day, null);
});

test("overloaded days are not suggested", () => {
  const assignments = [
    assignment(1, "Big Project", "2026-12-09", 4),
    assignment(2, "Reading", "2026-12-11", 1)
  ];
  const week = buildWeek(assignments, wednesday);

  const reading = buildSuggestions(assignments, week, wednesday)
    .find((item) => item.assignment.title === "Reading");

  // Wednesday (today) has 4h, so Thursday is the only valid day before Friday.
  assert.equal(reading.day.key, "2026-12-10");
});
