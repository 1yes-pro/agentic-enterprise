// Матрица доступа «до → после»: что изменит правка политик. Для проверки «слишком широко».
// node matrix.cjs <file.tests.json> <до.cedar[,до2.cedar]> [операция,операция]
//   «после» – policies из файла тестов; «до» – список файлов через запятую (пусто – «ничего не разрешено»).
//   Операции – только эти Operation: с пустым «до» печатает весь доступ к новой операции.
// Перебор: все User и Agent из entities × действия × Operation × контексты
// (matrixContexts из файла тестов, иначе defaults.context). Действия – 4, а если в файле тестов есть
// operationActions {operationId: action} – только действие из контракта. Печатает только изменившиеся решения.
const fs = require("fs");
const path = require("path");
const cedar = require("@cedar-policy/cedar-wasm/nodejs");

const [testsPath, beforeArg = "", onlyArg = ""] = process.argv.slice(2);
const dir = path.dirname(testsPath);
const t = JSON.parse(fs.readFileSync(testsPath, "utf8"));
const schema = fs.readFileSync(path.join(dir, t.schema), "utf8");
const read = (files) => files.map((p) => fs.readFileSync(p, "utf8")).join("\n");
const after = read(t.policies.map((p) => path.join(dir, p)));
const before = read(beforeArg ? beforeArg.split(",") : []);

const principals = t.entities.filter((e) => ["User", "Agent"].includes(e.uid.type)).map((e) => e.uid);
const only = onlyArg ? onlyArg.split(",") : null;
const operations = t.entities.filter((e) => e.uid.type === "Operation" && (!only || only.includes(e.uid.id)))
  .map((e) => e.uid);
const allActions = ["read", "createDraft", "command", "send"];
const actionsOf = (o) => (t.operationActions?.[o.id] ? [t.operationActions[o.id]] : allActions);
const contexts = t.matrixContexts || [t.defaults?.context || {}];

const decide = (policies, principal, action, resource, context) => {
  const r = cedar.isAuthorized({ principal, action: { type: "Action", id: action }, resource, context,
    schema, validateRequest: true, policies: { staticPolicies: policies }, entities: t.entities });
  return r.type === "success" ? r.response.decision : "error";
};

let changed = 0;
contexts.forEach((ctx, i) => {
  for (const p of principals) for (const o of operations) for (const a of actionsOf(o)) {
    const b = decide(before, p, a, o, ctx);
    const n = decide(after, p, a, o, ctx);
    if (b !== n) { changed++; console.log(`[контекст ${i}] ${p.type}::${p.id} ${a} ${o.id}: ${b} → ${n}`); }
  }
});
console.log(`изменилось решений: ${changed}`);
