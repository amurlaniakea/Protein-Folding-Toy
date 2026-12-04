// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martinez <amurlaniakea@gmail.com>

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const repoRoot = path.resolve(__dirname, "..");
const htmlContent = fs.readFileSync(path.join(repoRoot, "index.html"), "utf8");
const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, "Missing inline script in index.html");
const sandbox = { module: { exports: {} }, exports: {}, console };
vm.runInNewContext(scriptMatch[1], sandbox);
const core = sandbox.module.exports;

test("SPDX license header and author attribution exist across files", () => {
  const filesToCheck = [
    path.join(repoRoot, "index.html"),
    path.join(repoRoot, "README.md"),
    path.join(repoRoot, ".github", "workflows", "pages.yml"),
    __filename
  ];
  for (const file of filesToCheck) {
    const content = fs.readFileSync(file, "utf8");
    assert.ok(content.includes("SPDX-License-Identifier: AGPL-3.0-or-later"), "Missing SPDX in " + file);
    assert.ok(content.includes("Pedro Sordo Martínez"), "Missing author in " + file);
    assert.ok(content.includes("amurlaniakea@gmail.com"), "Missing email in " + file);
  }
});

test("Trilingual support (ES, EN, FR), dark/light theme, and AlphaFold didactic note exist", () => {
  const readme = fs.readFileSync(path.join(repoRoot, "README.md"), "utf8");
  assert.ok(core.I18N.es && core.I18N.en && core.I18N.fr, "Missing ES/EN/FR dictionary entries");
  assert.ok(htmlContent.includes("data-theme=\"dark\""), "Missing default dark theme");
  assert.ok(htmlContent.includes("shadowBlur"), "Missing neon geodesic shadowBlur effect");
  assert.ok(htmlContent.includes("AlphaFold"), "Missing AlphaFold didactic clarification");
  assert.ok(readme.includes("## Español") && readme.includes("## English") && readme.includes("## Français"), "Missing trilingual sections in README");
});

test("Sequence parsing, chain creation, and energy calculation behave deterministically", () => {
  const parsed = core.parseSequence("h-p + ? x 1 - h");
  assert.equal(JSON.stringify(parsed), JSON.stringify(["H", "-", "P", "+", "-", "H"]));
  const chain = core.createChain("H+P-");
  assert.equal(chain.length, 4);
  assert.equal(chain[1].charge, 1);
  assert.equal(chain[3].charge, -1);
  const compactNodes = [
    { type: "H", charge: 0, x: 100, y: 100 },
    { type: "H", charge: 0, x: 118, y: 100 },
    { type: "+", charge: 1, x: 109, y: 114 },
    { type: "-", charge: -1, x: 109, y: 122 }
  ];
  const extendedNodes = [
    { type: "H", charge: 0, x: 40, y: 100 },
    { type: "H", charge: 0, x: 170, y: 100 },
    { type: "+", charge: 1, x: 250, y: 100 },
    { type: "-", charge: -1, x: 360, y: 100 }
  ];
  const eCompact = core.computeEnergies(compactNodes, { hydroStrength: 2.0, elecStrength: 2.0 });
  const eExtended = core.computeEnergies(extendedNodes, { hydroStrength: 2.0, elecStrength: 2.0 });
  assert.ok(eCompact.total < eExtended.total, "Compact favorable folding should have lower total energy");
});
