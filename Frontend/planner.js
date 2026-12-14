// Planning logic with no DOM access, shared by the browser (app.js) and the
// Node test suite (backend/test/planner.test.js).
(function (root) {
  const OVERLOAD_HOURS = 3;

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // The Monday–Sunday week containing `today`, with open-assignment hours per due date.
  function buildWeek(assignments, today = new Date()) {
    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const dayOfWeek = monday.getDay();
    monday.setDate(monday.getDate() + (dayOfWeek === 0 ? -6 : 1 - dayOfWeek));

    const week = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);

      const key = localDateString(date);
      const dayAssignments = assignments.filter(
        (item) => !item.completed && item.due_date === key
      );
      const hours = dayAssignments.reduce(
        (total, item) => total + Number(item.estimated_hours || 0),
        0
      );

      week.push({
        name: date.toLocaleDateString(undefined, { weekday: "short" }),
        date: date.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        key,
        hours,
        assignments: dayAssignments,
        overloaded: hours > OVERLOAD_HOURS
      });
    }
    return week;
  }

  // For the next few open assignments, pick the lightest day this week that is
  // today or later and before the due date. `day` is null when no such day exists.
  function buildSuggestions(assignments, week, today = new Date(), limit = 3) {
    const todayKey = localDateString(today);
    return assignments
      .filter((item) => !item.completed && item.due_date >= todayKey)
      .sort((a, b) => a.due_date.localeCompare(b.due_date))
      .slice(0, limit)
      .map((item) => {
        const day = week
          .filter((d) => d.key >= todayKey && d.key < item.due_date && d.hours <= OVERLOAD_HOURS)
          .sort((a, b) => a.hours - b.hours)[0] || null;
        return { assignment: item, day };
      });
  }

  const Planner = { OVERLOAD_HOURS, localDateString, buildWeek, buildSuggestions };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = Planner;
  } else {
    root.Planner = Planner;
  }
})(this);
