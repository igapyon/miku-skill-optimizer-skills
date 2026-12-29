import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

test("bundle contains the renamed skill and its required trial reference", () => {
  execFileSync(process.execPath, ["scripts/build-skill-bundle.mjs"]);
  const root = "bundle/miku-skill-optimizer-skills/skills/igapyon-miku-skill-optimizer";
  assert.match(readFileSync(join(root, "SKILL.md"), "utf8"), /^name: igapyon-miku-skill-optimizer$/m);
  assert.ok(existsSync(join(root, "references/evaluation/trials.md")));
});
