import Eleventy from "@11ty/eleventy";
import { rm, readFile, writeFile, readdir, cp } from "node:fs/promises";
import { relative, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const offline = process.argv.includes("--offline");
if (offline) delete process.env.SITE_URL;
await rm("_site", { recursive: true, force: true });
await new Eleventy().write();

// A separate, double-clickable preview for viewing the site without a web server.
if (offline) {
  const out = "preview";
  await rm(out, { recursive: true, force: true });
  await cp("_site", out, {recursive: true});
  for (const file of await readdir(out, {recursive: true})) {
    if (!file.endsWith(".html")) continue;
    const path = join(out, file);
    const html = (await readFile(path, "utf8")).replace(/(href|src)="\/(?!\/)([^"#?]*)([^"]*)"/g,
      (_, key, target, tail) => {
        const to = (!target || target.endsWith("/")) ? target + "index.html" : target;
        return key + '="' + relative(dirname(file), to).replaceAll("\\", "/") + tail + '"';
      });
    await writeFile(path, html);
  }
}
