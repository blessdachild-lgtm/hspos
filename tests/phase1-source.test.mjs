import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("tiebreaker counter uses a dynamic total", () => {
  assert.match(html, /id="qTotal">8/);
  assert.match(html, /qTotal"\)\.textContent = QUESTIONS\.length \+ 1/);
  assert.doesNotMatch(html, /Question <span id="qNum">1<\/span> of 8/);
});

test("Professional and Social contexts are required and routed to Phase 2", () => {
  assert.match(html, /value="professional"/);
  assert.match(html, /value="social"/);
  assert.match(html, /Choose a context to continue/);
  assert.match(html, /context=\$\{operatingContext\}/);
  assert.match(html, /PROFESSIONAL_QUESTIONS/);
  assert.match(html, /hspos-phase2-git-integration-wo-004-blessdachild-2816s-projects\.vercel\.app/);
  assert.match(html, /hspos-phase2-git-portfolio-blessdachild-2816s-projects\.vercel\.app/);
  assert.match(html, /https:\/\/hspos-phase2\.vercel\.app/);
});

test("Phase 1 session restore keeps the chosen context across refresh", () => {
  assert.match(html, /hspos_phase1_session_v1/);
  assert.match(html, /function persistSession/);
  assert.match(html, /function restoreSession/);
  assert.match(html, /sessionStorage/);
});

test("interactive controls keep a visible keyboard focus style", () => {
  assert.match(html, /button:focus-visible/);
  assert.match(html, /outline: 2px solid var\(--gold\)/);
});

test("Foundation Intact does not route to a correction module", () => {
  assert.match(html, /No correction module is assigned/);
  assert.match(html, /primary !== "baseline"/);
  assert.doesNotMatch(html, /phase2Link\.href = `\$\{phase2Origin\}\/\?module=state/);
});

test("portfolio briefing explains fictional practice and invite-code coaching", () => {
  assert.match(html, /id="portfolioNote"/);
  assert.match(html, /Use fictional scenarios/);
  assert.match(html, /AI coaching asks for an invite code/);
  assert.match(html, /Fictional practice records are not verified behavioral improvement/);
});

test("Phase 2 recovery copy is present and URLs stay free of journal fields", () => {
  assert.match(html, /If Phase 2 does not open/);
  assert.match(html, /Do not paste journal text into a URL/);
  assert.doesNotMatch(html, /phase2Link\.href = `[^`]*spikeSignature/);
});
