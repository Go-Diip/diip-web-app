import assert from "node:assert/strict"
import { cpSync, readFileSync, existsSync, rmSync } from "node:fs"
import { resolve } from "node:path"

const directory = resolve("www")
const home = readFileSync(resolve(directory, "index.html"), "utf8")
const missing = readFileSync(resolve(directory, "404.html"), "utf8")
const styles = ["studio/coming-soon.css", "studio/editorial.css"]
  .map(path => readFileSync(resolve(directory, path), "utf8"))
  .join("\n")
for (const [, path] of (home + missing + styles).matchAll(
  /(?:src=|href=|url\()"(\/[^"#]+)"/g
)) {
  assert.ok(existsSync(resolve(directory, "." + path)), "Missing asset " + path)
}
for (const [, id] of home.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(home.includes('id="' + id + '"'), "Missing section " + id)
}
const organization = JSON.parse(
  home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
)
assert.equal(organization.legalName, "DIIP LLC")
assert.ok(home.includes('href="mailto:' + organization.email + '"'))
const output = resolve(directory, "../dist")
rmSync(output, { recursive: true, force: true })
cpSync(directory, output, { recursive: true })
console.log(
  "Static site assets, organization data, contact and navigation verified."
)
