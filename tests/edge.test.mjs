import test from "node:test";
import assert from "node:assert";
import { CONFIG, compute, stations, clampNumber, sanitizeInputs, orbitTransform, MAX_INPUT } from "../src/logic.js";

test("clampNumber handles negative, zero, over-cap, empty and non-numbers", () => {
  assert.equal(clampNumber(-50).value, 0);
  assert.match(clampNumber(-50).note, /below the minimum/);
  assert.equal(clampNumber(0).value, 0);
  assert.equal(clampNumber(0).note, "");
  assert.equal(clampNumber(2000000).value, MAX_INPUT);
  assert.match(clampNumber(2000000).note, /capped at 1,000,000/);
  assert.equal(clampNumber("").value, 0);
  assert.equal(clampNumber("abc").value, 0);
  assert.equal(clampNumber(Infinity).value, MAX_INPUT);
  assert.equal(clampNumber(-Infinity).value, 0);
  assert.equal(clampNumber(NaN).value, 0);
});

test("compute never renders NaN or Infinity, whatever is typed", () => {
  for (const bad of [{ servers: NaN }, { write: Infinity }, { pii: -999 }, { reviewed: 10 ** 12 }, null, "junk", {}]) {
    const r = compute(bad);
    assert.ok(Number.isFinite(r.score) && r.score >= 0 && r.score <= 100);
    assert.ok(!/NaN|Infinity/.test(JSON.stringify(r)), JSON.stringify(bad));
  }
  assert.equal(sanitizeInputs({ servers: 10 ** 9 }).servers, 100);
  assert.equal(sanitizeInputs({ servers: -5 }).servers, 0);
});

test("zero servers is an honest empty register, not a fake score", () => {
  const r = compute({ ...CONFIG.defaults, servers: 0 });
  assert.equal(r.empty, true);
  assert.match(r.verdict, /No servers registered yet/);
  assert.equal(r.kpis[1][1], "not scored");
  const st = stations({ ...CONFIG.defaults, servers: 0 });
  assert.equal(st.length, 1);
  assert.match(st[0].detail, /nothing to score yet/i);
});

test("stations carry real computed risk contributions", () => {
  const st = stations(CONFIG.defaults);
  assert.equal(st.length, 6);
  const write = st.find(s => s.id === "write");
  assert.match(write.metric, /35% exposure, adds 12\.3 risk points/);
  assert.equal(st.at(-1).id, "overall");
  assert.match(st.at(-1).metric, /Risk \d+\/100 across 12 servers/);
  const calm = stations({ servers: 3, write: 0, pii: 0, reviewed: 100, owners: 100, sandbox: 100 });
  assert.ok(calm.every(s => s.status === "PASS"));
});

test("orbit geometry is finite and zoom is bounded", () => {
  assert.match(orbitTransform(1, 0, 6, 1), /rotateY\(60deg\)/);
  assert.match(orbitTransform(0, 0, 6, 99), /\* 1\.3\)/);
  assert.ok(!/NaN|Infinity/.test(orbitTransform(0, 0, 0, NaN)));
});
