// Post-build fixups for the static export.
//
// Next writes the branded not-found page twice: `out/404.html` (which EdgeOne
// serves, with a real 404 status, for any path it cannot match) and
// `out/404/index.html` (a real file, so a request for /404/ answers 200 - a soft
// 404). Dropping the directory leaves only the file EdgeOne treats as the
// not-found handler, so /404/ answers 404 like any other unknown path and the
// branded page still renders.

import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;

const notFoundPage = join(OUT, "404.html");
if (!existsSync(notFoundPage) || statSync(notFoundPage).size === 0) {
  throw new Error("postbuild: out/404.html is missing; the 404 handler would be empty");
}

const softNotFound = join(OUT, "404");
if (existsSync(softNotFound)) {
  rmSync(softNotFound, { recursive: true, force: true });
  console.log("postbuild: removed out/404/ so /404/ answers 404");
} else {
  console.log("postbuild: out/404/ already absent");
}

// ---------------------------------------------------------------------------
// English moved from /en/* to the root, so every /en/ URL that is already out
// there has to keep working. Two mechanisms, because the host applies one and
// the other is the safety net:
//
//   out/_redirects  Cloudflare's static-asset redirect rules: a real 301 for
//                   every /en/ path, including the capitalised variants that
//                   people type by hand.
//   out/en/**       A static page per old URL with a canonical, a meta refresh
//                   and a script redirect, in case the host ever stops applying
//                   _redirects. Redirect rules win over assets, so these are
//                   never served while _redirects is in force.
// ---------------------------------------------------------------------------

const OLD_PREFIX = "/en";

function pageDirectories(dir, prefix = "") {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (prefix === "" && (entry.name.startsWith("_") || entry.name === "assets" || entry.name === OLD_PREFIX || entry.name === "ar")) {
      continue;
    }
    const full = join(dir, entry.name);
    const path = `${prefix}/${entry.name}`;
    if (existsSync(join(full, "index.html"))) found.push(path);
    found.push(...pageDirectories(full, path));
  }
  return found;
}

const pages = pageDirectories(OUT); // ["/about", "/services/electrical-works", ...]

const rules = ["# Old English URLs now live at the root."];
for (const variant of [OLD_PREFIX, "/EN", "/En", "/eN"]) {
  rules.push(`${variant} / 301`);
  rules.push(`${variant}/* /:splat 301`);
}
writeFileSync(join(OUT, "_redirects"), `${rules.join("\n")}\n`);

let mirrors = 0;
for (const path of pages) {
  const target = `${path}/`;
  const dir = join(OUT, OLD_PREFIX, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting to ${target}</title>
<link rel="canonical" href="https://asgc-construction.com${target}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace("${target}" + location.search + location.hash);</script>
</head>
<body><p>This page has moved to <a href="${target}">${target}</a>.</p></body>
</html>
`
  );
  mirrors += 1;
}
console.log(`postbuild: ${rules.length - 1} redirect rules, ${mirrors} old /en/ pages mirrored`);
