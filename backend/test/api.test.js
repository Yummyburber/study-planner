const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const testDataDirectory = fs.mkdtempSync(
  path.join(os.tmpdir(), "study-planner-tests-")
);

process.env.DATA_DIRECTORY = testDataDirectory;

const app = require("../server");

test("health endpoint returns OK", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
});

test("classes can be created and retrieved", async () => {
  const created = await request(app)
    .post("/api/classes")
    .send({ name: "Test Computer Science" });

  assert.equal(created.status, 201);
  assert.equal(created.body.name, "Test Computer Science");

  const response = await request(app).get("/api/classes");

  assert.equal(response.status, 200);
  assert.ok(response.body.some(
    (course) => course.name === "Test Computer Science"
  ));
});

test("empty class names are rejected", async () => {
  const response = await request(app)
    .post("/api/classes")
    .send({ name: "   " });

  assert.equal(response.status, 400);
});

test("assignments can be created", async () => {
  const response = await request(app)
    .post("/api/assignments")
    .send({
      title: "Test Assignment",
      due_date: "2027-01-15",
      estimated_hours: 2
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, "Test Assignment");
  assert.equal(response.body.estimated_hours, 2);
});

test("assignments without due dates are rejected", async () => {
  const response = await request(app)
    .post("/api/assignments")
    .send({ title: "Missing Due Date" });

  assert.equal(response.status, 400);
});

test("negative study hours are rejected", async () => {
  const response = await request(app)
    .post("/api/assignments")
    .send({
      title: "Invalid Hours",
      due_date: "2027-01-15",
      estimated_hours: -2
    });

  assert.equal(response.status, 400);
});

test("assignments can be marked complete", async () => {
  const created = await request(app)
    .post("/api/assignments")
    .send({
      title: "Completion Test",
      due_date: "2027-01-20",
      estimated_hours: 1
    });

  const response = await request(app)
    .patch(`/api/assignments/${created.body.id}/complete`);

  assert.equal(response.status, 200);
  assert.equal(response.body.completed, 1);
});

test("editing a completed assignment keeps it completed", async () => {
  const created = await request(app)
    .post("/api/assignments")
    .send({ title: "Edit Keeps Status", due_date: "2027-01-22", estimated_hours: 2 });

  await request(app).patch(`/api/assignments/${created.body.id}/complete`);

  // Same body shape the edit form sends: no `completed` field.
  const response = await request(app)
    .put(`/api/assignments/${created.body.id}`)
    .send({
      title: "Edit Keeps Status (renamed)",
      class_id: null,
      due_date: "2027-01-22",
      estimated_hours: 3,
      notes: ""
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.title, "Edit Keeps Status (renamed)");
  assert.equal(response.body.completed, 1);
});

test("an edit can still reopen an assignment explicitly", async () => {
  const created = await request(app)
    .post("/api/assignments")
    .send({ title: "Explicit Reopen", due_date: "2027-01-23", estimated_hours: 1 });

  await request(app).patch(`/api/assignments/${created.body.id}/complete`);

  const response = await request(app)
    .put(`/api/assignments/${created.body.id}`)
    .send({ title: "Explicit Reopen", due_date: "2027-01-23", estimated_hours: 1, completed: false });

  assert.equal(response.status, 200);
  assert.equal(response.body.completed, 0);
});
