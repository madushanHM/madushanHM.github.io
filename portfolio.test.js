import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
test("production entry points exist", () => {
  for (const ext of ["js", "css"]) {
    const path = html
      .match(new RegExp('"/assets/[^"]+[.]' + ext + '"'))[0]
      .slice(1, -1);
    assert.ok(readFileSync("dist" + path).length);
  }
});
test("download and hero image are valid file types", () => {
  assert.equal(
    readFileSync("dist/Hirusha-Madhushan-CV.pdf").toString("ascii", 0, 5),
    "%PDF-",
  );
  assert.equal(readFileSync("dist/knot.webp").toString("ascii", 8, 12), "WEBP");
});
