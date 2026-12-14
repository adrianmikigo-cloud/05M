import { mkdir, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(projectRoot, 'dist');
const siteDirectory = join(dist, 'wubbe');
const redirectPath = '/05M/wubbe/';

const entries = await readdir(dist, { withFileTypes: true });
await rm(siteDirectory, { recursive: true, force: true });
await mkdir(siteDirectory, { recursive: true });

for (const entry of entries) {
  if (entry.name === 'wubbe') continue;
  await rename(join(dist, entry.name), join(siteDirectory, entry.name));
}

await writeFile(join(dist, 'index.html'), `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <meta name="robots" content="noindex">
    <meta http-equiv="refresh" content="0; url=${redirectPath}">
    <link rel="canonical" href="https://adrianmikigo-cloud.github.io${redirectPath}">
    <title>WÜBBE — Seite verschoben</title>
  </head>
  <body>
    <p>Die WÜBBE-Seite finden Sie jetzt unter <a href="${redirectPath}">adrianmikigo-cloud.github.io/05M/wubbe/</a>.</p>
  </body>
</html>
`, 'utf8');
