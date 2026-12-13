// Post-build fixups for the static export.
//
// Next writes the branded not-found page twice: `out/404.html` (which EdgeOne
// serves, with a real 404 status, for any path it cannot match) and
// `out/404/index.html` (a real file, so a request for /404/ answers 200 - a soft
// 404). Dropping the directory leaves only the file EdgeOne treats as the
// not-found handler, so /404/ answers 404 like any other unknown path and the
// branded page still renders.

import { existsSync, rmSync, statSync } from "node:fs";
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
