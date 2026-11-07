// Проверка политик: схема, строгая валидация, запрет безусловного permit, тесты решений.
// node run.cjs <file.tests.json>   (нужен пакет @cedar-policy/cedar-wasm; код выхода 1 – есть ошибки)
const fs = require("fs");
const path = require("path");
const cedar = require("@cedar-policy/cedar-wasm/nodejs");

const testsPath = process.argv[2];
const dir = path.dirname(testsPath);
const t = JSON.parse(fs.readFileSync(testsPath, "utf8"));
const schema = fs.readFileSync(path.join(dir, t.schema), "utf8");
const policies = t.policies.map((p) => fs.readFileSync(path.join(dir, p), "utf8")).join("\n");
let errors = 0;
const fail = (msg) => { errors++; console.log("ОШИБКА " + msg); };

// 1. Схема разбирается.
const s = cedar.checkParseSchema(schema);
if (s.type !== "success") fail("схема: " + JSON.stringify(s.errors));

// 2. Политики проходят строгую валидацию по схеме.
const v = cedar.validate({ schema, policies: { staticPolicies: policies }, validationSettings: { mode: "strict" } });
if (v.type !== "success") fail("валидация: " + JSON.stringify(v.errors));
else {
  for (const e of v.validationErrors) fail(`валидация ${e.policyId}: ${e.error.message}`);
  for (const w of v.validationWarnings) console.log(`предупреждение ${w.policyId}: ${w.error.message}`);
}

// 3. Безусловный permit: без условий и без ограничения кого-то из principal / resource.
const parts = cedar.policySetTextToParts(policies);
if (parts.type !== "success") fail("разбор: " + JSON.stringify(parts.errors));
else for (const text of parts.policies) {
  const j = cedar.policyToJson(text);
  if (j.type !== "success") { fail("policyToJson: " + JSON.stringify(j.errors)); continue; }
  const p = j.json;
  if (p.effect !== "permit") continue;
  const head = text.split("\n").find((l) => l.trim() && !l.trim().startsWith("//")) || text;
  if (p.conditions.length === 0 && (p.principal.op === "All" || p.resource.op === "All"))
    fail("безусловный permit: " + head.trim());
  else if (p.action.op === "All")
    console.log("предупреждение: permit на все действия: " + head.trim());
}

// 4. Тесты решений.
const uid = (s) => { const i = s.indexOf("::"); return { type: s.slice(0, i), id: s.slice(i + 2) }; };
let passed = 0;
for (const c of t.cases) {
  const context = { ...(t.defaults?.context || {}), ...(c.context || {}) };
  const r = cedar.isAuthorized({
    principal: uid(c.principal), action: { type: "Action", id: c.action }, resource: uid(c.resource),
    context, schema, validateRequest: true, policies: { staticPolicies: policies }, entities: t.entities,
  });
  if (r.type !== "success") { fail(`«${c.name}»: ${JSON.stringify(r.errors)}`); continue; }
  const got = r.response.decision;
  const errs = r.response.diagnostics.errors;
  if (errs.length) fail(`«${c.name}»: ошибки вычисления ${JSON.stringify(errs)}`);
  if (got !== c.expect) fail(`«${c.name}»: ожидали ${c.expect}, получили ${got} (политики: ${r.response.diagnostics.reason.join(", ") || "нет"})`);
  else passed++;
}
console.log(`тесты: ${passed} из ${t.cases.length}; ошибок: ${errors}`);
process.exit(errors ? 1 : 0);
