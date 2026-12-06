import { cp, copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The canonical asset tree lives in the published @moonwitness/assets package, so resolve it
// through the Board's dependency tree instead of the removed workspace copy.
const requireFromBoard = createRequire(path.join(root, 'apps/board/package.json'));
const assetsManifestPath = requireFromBoard.resolve('@moonwitness/assets/manifest.json');
// Bun's linked store keeps the package root at the manifest's directory; walking up one
// level would land on the `@moonwitness` scope folder, which has no asset trees.
const source = path.dirname(assetsManifestPath);
const target = path.join(root, 'apps/board/public');
for (const directory of ['brand', 'illustrations', 'sounds']) {
  await mkdir(path.join(target, directory), { recursive: true });
  await cp(path.join(source, directory), path.join(target, directory), {
    recursive: true,
    force: true,
    filter: (sourcePath) => !sourcePath.includes(`${path.sep}source${path.sep}`),
  });
}
const faviconSource = path.join(source, 'brand/favicon.svg');
const faviconTarget = path.join(target, 'favicon.svg');
const faviconContents = await readFile(faviconSource);
let existingFavicon = null;
try {
  existingFavicon = await readFile(faviconTarget);
} catch (error) {
  if (error?.code !== 'ENOENT') throw error;
}

if (!existingFavicon?.equals(faviconContents)) {
  try {
    await copyFile(faviconSource, faviconTarget);
  } catch (error) {
    // Some Windows-mounted workspaces report an unclassified copyfile error;
    // writing the already-read bytes avoids the platform's native copy path.
    if (process.platform !== 'win32' || error?.code !== 'UNKNOWN') throw error;
    await writeFile(faviconTarget, faviconContents);
  }
}
