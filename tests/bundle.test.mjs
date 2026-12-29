import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

test("bundle contains the optimizer and its reference routes", () => {
  execFileSync(process.execPath, ["scripts/build-skill-bundle.mjs"]);
  const root = "bundle/miku-skill-optimizer-skills/skills/igapyon-miku-skill-optimizer";
  assert.match(readFileSync(join(root, "SKILL.md"), "utf8"), /^name: igapyon-miku-skill-optimizer$/m);
  const entry = readFileSync(join(root, "SKILL.md"), "utf8");
  const routes = [...entry.matchAll(/\]\((references\/[^)#]+)\)/g)].map(match => match[1]);
  assert.ok(routes.includes("references/evaluation/trials.md"));
  for (const route of routes) assert.ok(existsSync(join(root, route)), route);
});
