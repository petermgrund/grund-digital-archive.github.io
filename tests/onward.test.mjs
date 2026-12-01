// Checks where 404.html passes an address such as /XFETYZ?to=origin. Run: node tests/onward.test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../404.html", import.meta.url), "utf8");
const block = html.slice(html.indexOf("// BEGIN onward"), html.indexOf("// END onward"));
const onward = new Function(block + "\nreturn onward;")();

const R = "https://resolver.example/";
const WORDS = ["origin", "backup"];

const cases = [
  // resolver, search, expected
  [R, "?to=origin", "https://resolver.example/origin/XFETYZ"],
  [R, "?to=backup", "https://resolver.example/backup/XFETYZ"],
  ["https://resolver.example", "?to=origin", "https://resolver.example/origin/XFETYZ"],   // no trailing slash
  ["https://resolver.example//", "?to=origin", "https://resolver.example/origin/XFETYZ"],
  [R, "?x=1&to=origin", "https://resolver.example/origin/XFETYZ"],
  [R, "", null],                      // an ordinary code address shows the page
  [R, "?to=", null],
  [R, "?to=elsewhere", null],         // only the listed words are passed on
  [R, "?to=Origin", null],
  [R, "?to=https://evil.example", null],
  [R, "?to=origin/../x", null],
  [R, "?to=origin&stay", null],       // ?stay always shows the page
  ["", "?to=origin", null],           // resolver switched off
];

for (const [resolver, search, expected] of cases) {
  assert.equal(onward(resolver, WORDS, "XFETYZ", search), expected, `${resolver || "(off)"} ${search}`);
}

// The setting ships switched off or as an https address, never as something else.
const setting = html.match(/const RESOLVER = "([^"]*)";/);
assert.ok(setting, "RESOLVER setting not found in 404.html");
assert.ok(setting[1] === "" || /^https:\/\/[a-z0-9.-]+\/?$/.test(setting[1]), `unexpected RESOLVER: ${setting[1]}`);

console.log(`onward: ${cases.length} cases passed`);
