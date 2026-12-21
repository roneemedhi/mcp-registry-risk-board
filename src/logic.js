export const CONFIG={
 "name": "MCP Registry Risk Board",
 "repo": "mcp-registry-risk-board",
 "tag": "Govern MCP tools before they govern you",
 "live": "https://mcprisk.productbyronee.me/",
 "fields": [
  {
   "k": "servers",
   "l": "MCP servers",
   "t": "number",
   "mn": 1,
   "mx": 100,
   "st": 1,
   "d": 12,
   "u": "",
   "o": []
  },
  {
   "k": "write",
   "l": "Servers with write access %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 35,
   "u": 50,
   "o": []
  },
  {
   "k": "pii",
   "l": "Servers touching PII %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 25,
   "u": 50,
   "o": []
  },
  {
   "k": "reviewed",
   "l": "Servers reviewed %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": 50,
   "o": []
  },
  {
   "k": "owners",
   "l": "Servers with owner %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 70,
   "u": 50,
   "o": []
  },
  {
   "k": "sandbox",
   "l": "Sandboxed %",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 40,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "servers": 12,
  "write": 35,
  "pii": 25,
  "reviewed": 55,
  "owners": 70,
  "sandbox": 40
 },
 "chips": [
  "Model Context Protocol",
  "least privilege",
  "audit trail",
  "sandbox",
  "third-party risk",
  "kill switch"
 ]
}
export function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x))}
export function compute(v){
const risk=Math.round(clamp(v.write*.35+v.pii*.35+(100-v.reviewed)*.2+(100-v.sandbox)*.1,5,98));const score=100-risk;
const rows=[['Write access',v.write+'%','High risk','Approval gate'],['PII access',v.pii+'%','High risk','Data minimisation'],['Reviewed',v.reviewed+'%','Control','Quarterly review'],['Sandboxed',v.sandbox+'%','Control','Isolate tools'],['Owned',v.owners+'%','Control','Named owner']];
const recs=['Least privilege by default, read-only unless write is proven.','Review PII and write-access servers first.','Pin versions, log every tool call, kill switch per server.'];
return {score,verdict:risk>=65?'High MCP risk':risk>=40?'Moderate MCP risk':'Controlled MCP estate',kpis:[['Servers',v.servers],['Risk score',risk+'/100'],['Reviewed',v.reviewed+'%']],series:[['Write',v.write],['PII',v.pii],['Unreviewed',100-v.reviewed],['Unsandboxed',100-v.sandbox]],rows,recs}
}
