export const CONFIG={
 "name": "MCP Registry Risk Board",
 "repo": "mcp-registry-risk-board",
 "tag": "Govern MCP tools before they govern you",
 "live": "https://mcprisk.productbyronee.me/",
 "fields": [
  {"k":"servers","l":"MCP servers","t":"number","mn":0,"mx":100,"st":1,"d":12,"u":"","o":[]},
  {"k":"write","l":"Servers with write access %","t":"range","mn":0,"mx":100,"st":5,"d":35,"u":50,"o":[]},
  {"k":"pii","l":"Servers touching PII %","t":"range","mn":0,"mx":100,"st":5,"d":25,"u":50,"o":[]},
  {"k":"reviewed","l":"Servers reviewed %","t":"range","mn":0,"mx":100,"st":5,"d":55,"u":50,"o":[]},
  {"k":"owners","l":"Servers with owner %","t":"range","mn":0,"mx":100,"st":5,"d":70,"u":50,"o":[]},
  {"k":"sandbox","l":"Sandboxed %","t":"range","mn":0,"mx":100,"st":5,"d":40,"u":50,"o":[]}
 ],
 "defaults": {"servers":12,"write":35,"pii":25,"reviewed":55,"owners":70,"sandbox":40},
 "chips": ["Model Context Protocol","least privilege","audit trail","sandbox","third-party risk","kill switch"]
};

// Every numeric input is first held inside 0..1,000,000, then inside the
// field's own range. Nothing the user types can produce NaN or Infinity.
export const MAX_INPUT = 1000000;

export function clamp(x, lo, hi) {
  const n = Number(x);
  if (!Number.isFinite(n)) return lo;
  return Math.min(hi, Math.max(lo, n));
}

// Returns the safe value plus a plain-English note when the raw entry had
// to be changed, so the interface can explain the clamp instead of hiding it.
export function clampNumber(raw, lo = 0, hi = MAX_INPUT) {
  if (raw === "" || raw === null || raw === undefined) {
    return { value: lo, note: "Empty entry treated as " + lo + "." };
  }
  const n = Number(raw);
  if (Number.isNaN(n)) return { value: lo, note: "That was not a number, so it was treated as " + lo + "." };
  if (n === Infinity) return { value: hi, note: "That was larger than any number we can use, so it was capped at " + hi.toLocaleString("en-GB") + "." };
  if (n === -Infinity) return { value: lo, note: "That was smaller than any number we can use, so it was raised to " + lo + "." };
  if (n < lo) return { value: lo, note: n.toLocaleString("en-GB") + " is below the minimum, so it was raised to " + lo + "." };
  if (n > hi) return { value: hi, note: n.toLocaleString("en-GB") + " is above the maximum, so it was capped at " + hi.toLocaleString("en-GB") + "." };
  return { value: n, note: "" };
}

export function sanitizeInputs(v) {
  const out = {};
  for (const f of CONFIG.fields) {
    const raw = v && typeof v === "object" ? v[f.k] : undefined;
    const global = clampNumber(raw === undefined ? f.d : raw, 0, MAX_INPUT).value;
    out[f.k] = clamp(global, f.mn, f.mx);
  }
  return out;
}

export function fmt(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return "0";
  return String(Math.round(v * 100) / 100);
}

// Risk dimensions with their real weight in the score, so each walkthrough
// station can show its true computed contribution in points.
const DIMS = [
  ["Write access", "write", .35, "Servers that can change data, not only read it.", "Approval gate"],
  ["PII access", "pii", .35, "Servers that can reach personal data.", "Data minimisation"],
  ["Unreviewed", "reviewed", .2, "Servers nobody has reviewed yet.", "Quarterly review"],
  ["Unsandboxed", "sandbox", .1, "Servers running without isolation.", "Isolate tools"]
];

function exposure(v, key) {
  return (key === "reviewed" || key === "sandbox") ? 100 - v[key] : v[key];
}

export function compute(raw) {
  const v = sanitizeInputs(raw);
  const empty = v.servers === 0;
  const risk = empty ? 0 : Math.round(clamp(
    v.write * .35 + v.pii * .35 + (100 - v.reviewed) * .2 + (100 - v.sandbox) * .1, 5, 98));
  const rows = [
    ["Write access", fmt(v.write) + "%", "High risk", "Approval gate"],
    ["PII access", fmt(v.pii) + "%", "High risk", "Data minimisation"],
    ["Reviewed", fmt(v.reviewed) + "%", "Control", "Quarterly review"],
    ["Sandboxed", fmt(v.sandbox) + "%", "Control", "Isolate tools"],
    ["Owned", fmt(v.owners) + "%", "Control", "Named owner"]
  ];
  const recs = empty
    ? ["No servers registered yet. Add your first MCP server to the register, then score its permissions.",
       "Read-only by default, write access needs proof.",
       "Every server needs a named owner and a kill switch."]
    : ["Least privilege by default, read-only unless write is proven.",
       "Review PII and write-access servers first.",
       "Pin versions, log every tool call, kill switch per server."];
  return {
    score: empty ? 0 : 100 - risk, risk, empty,
    verdict: empty ? "No servers registered yet"
      : risk >= 65 ? "High MCP risk" : risk >= 40 ? "Moderate MCP risk" : "Controlled MCP estate",
    kpis: [["Servers", fmt(v.servers)], ["Risk score", empty ? "not scored" : risk + "/100"], ["Reviewed", fmt(v.reviewed) + "%"]],
    series: DIMS.map(d => [d[0] === "Write access" ? "Write" : d[0] === "PII access" ? "PII" : d[0], exposure(v, d[1])]),
    rows, recs, values: v
  };
}

// Walkthrough stations carry the real computed risk contribution of each
// dimension, plus ownership as a tracked control and an overall station.
export function stations(raw) {
  const r = compute(raw), v = r.values;
  if (r.empty) {
    return [{
      id: "empty", name: "Empty register", status: "WARN",
      metric: "0 servers registered",
      detail: "There is nothing to score yet. Register your first MCP server above and the risk stations will appear with real numbers."
    }];
  }
  const list = DIMS.map(d => {
    const exp = exposure(v, d[1]);
    const points = Math.round(exp * d[2] * 10) / 10;
    return {
      id: d[1], name: d[0], status: points >= 15 ? "FAIL" : points >= 7 ? "WARN" : "PASS",
      metric: fmt(exp) + "% exposure, adds " + fmt(points) + " risk points",
      detail: d[3] + " Control rule: " + d[4].toLowerCase() + ". This dimension contributes " + fmt(points) + " of the " + r.risk + " risk points."
    };
  });
  list.push({
    id: "owners", name: "Unowned servers", status: 100 - v.owners >= 50 ? "FAIL" : 100 - v.owners >= 20 ? "WARN" : "PASS",
    metric: fmt(100 - v.owners) + "% without a named owner",
    detail: "Ownership is tracked as a control, it is not part of the risk score formula. Every server still needs a named owner and a kill switch."
  });
  list.push({
    id: "overall", name: "Overall risk", status: r.risk >= 65 ? "FAIL" : r.risk >= 40 ? "WARN" : "PASS",
    metric: "Risk " + r.risk + "/100 across " + fmt(v.servers) + " servers",
    detail: r.verdict + ". Review the highest-contributing dimension first, not the average."
  });
  return list;
}

// Pure orbit geometry, shared by the 3D ring and its tests.
export function orbitTransform(index, active, total, zoom = 1) {
  const step = total > 0 ? 360 / total : 0;
  const angle = (index - active) * step;
  const z = clamp(zoom, 0.7, 1.3);
  // Counter-rotation keeps each station facing the viewer, so every
  // hotspot stays a full-size, readable target while it orbits.
  return "rotateY(" + fmt(angle) + "deg) translateZ(calc(var(--orbit-radius) * " + fmt(z) + ")) rotateY(" + fmt(-angle) + "deg)";
}
