import test from "node:test"
import assert from "node:assert"
import request from "supertest"
import app from "../app.js"

test("GET /api/health returns ok", async () => {
  const res = await request(app).get("/api/health")
  assert.strictEqual(res.status, 200)
  assert.strictEqual(res.body.status, "ok")
})

test("GET /api/entries without token returns 401", async () => {
  const res = await request(app).get("/api/entries")
  assert.strictEqual(res.status, 401)
  assert.ok(res.body.error)
})

test("POST /api/entries without token returns 401", async () => {
  const res = await request(app)
    .post("/api/entries")
    .send({ date: "2026-11-24", colorHex: "#FF6B6B", note: "test" })
  assert.strictEqual(res.status, 401)
})

test("POST /api/users rejects missing credentials", async () => {
  const res = await request(app).post("/api/users").send({})
  assert.strictEqual(res.status, 400)
  assert.ok(res.body.error)
})
