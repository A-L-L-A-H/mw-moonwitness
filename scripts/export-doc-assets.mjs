import { createHash } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { readdir, readFile, mkdir, writeFile, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import process from 'node:process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The canonical asset tree and manifest live in the published @moonwitness/assets package,
// so every read resolves through the installed package instead of the removed workspace copy.
const assetsPackageName = '@moonwitness/assets';
const assetsManifestSpecifier = `${assetsPackageName}/manifest.json`;
const requireFromBoard = createRequire(path.join(rootDirectory, 'apps/board/package.json'));
const assetsManifestPath = requireFromBoard.resolve(assetsManifestSpecifier);
// Bun resolves exports through .bun/<pkg>/node_modules/@moonwitness/...; walk up to the
// directory that actually owns package.json instead of assuming a fixed parent depth.
const packageRoot = (() => {
  let directory = path.dirname(assetsManifestPath);
  while (true) {
    try {
      const manifest = JSON.parse(readFileSync(path.join(directory, 'package.json'), 'utf8'));
      if (manifest?.name === assetsPackageName) return directory;
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
    const parent = path.dirname(directory);
    if (parent === directory) throw new Error(`Could not locate ${assetsPackageName} package root`);
    directory = parent;
  }
})();
const outputDirectory = path.join(rootDirectory, 'docs/assets/moonwitness');
const outputDirectoryRelative = 'docs/assets/moonwitness';
const assetManifestRelative = 'manifest.json';
const docsPackageManifestPath = path.join(rootDirectory, 'apps/docs/package.json');
const tokenPackageName = '@moonwitness/ui';
const tokenExportSpecifier = `${tokenPackageName}/styles/tokens.css`;
const tokenExportRelative = 'src/styles/tokens.css';
const generatedManifestName = 'asset-map.json';
const defaultTokenSourceLabel = (() => {
  try {
    const manifest = JSON.parse(readFileSync(docsPackageManifestPath, 'utf8'));
    const version = manifest.dependencies?.[tokenPackageName];
    if (typeof version === 'string' && version.length > 0 && !/^[~^<>=\s*]/u.test(version)) {
      return `npm:${tokenPackageName}@${version}/${tokenExportRelative}`;
    }
  } catch {
    // Fall back to unversioned package label when invoked outside the workspace tree.
  }
  return `npm:${tokenPackageName}/${tokenExportRelative}`;
})();
const defaultAssetSourceLabel = `npm:${assetsPackageName}/${assetManifestRelative}`;
// A Windows checkout with core.autocrlf turns these text assets into CRLF while
// every other runner reads the LF blobs, so hashing raw bytes recorded a
// fingerprint that was only reproducible on the machine that generated it.
const portableTextPattern = /\.(?:svg|css|json|js|mjs|ts|html|txt|xml|csv|md)$/iu;

function sha256(contents) {
  return createHash('sha256').update(contents).digest('hex');
}

function isPortableText(filePath) {
  return portableTextPattern.test(filePath);
}

function toPortableText(contents) {
  return Buffer.from(asBuffer(contents).toString('utf8').replaceAll('\r\n', '\n'), 'utf8');
}

function safeRelativePath(value) {
  if (typeof value !== 'string' || value.length === 0 || value.includes('\0')) {
    throw new Error('Generated asset paths must be non-empty relative paths');
  }
  const normalized = value.replaceAll('\\', '/');
  const segments = normalized.split('/');
  if (
    normalized.startsWith('/') ||
    /^[A-Za-z]:/u.test(normalized) ||
    segments.some((segment) => segment === '..' || segment === '.' || segment.length === 0)
  ) {
    throw new Error(`Unsafe generated asset path '${value}'`);
  }
  return normalized;
}

function resolveInsideOutput(relativePath) {
  const normalized = safeRelativePath(relativePath);
  const target = path.resolve(outputDirectory, normalized);
  const relative = path.relative(outputDirectory, target);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Generated asset path escapes '${outputDirectoryRelative}'`);
  }
  return target;
}

function asBuffer(contents) {
  return Buffer.isBuffer(contents) ? contents : Buffer.from(contents);
}

export function createDocAssetArtifacts({
  assetManifest,
  assetManifestContents,
  assetSources,
  tokenContents,
  assetSourceLabel = defaultAssetSourceLabel,
  tokenSource = defaultTokenSourceLabel,
}) {
  if (assetManifest.schemaVersion !== 1 || !Array.isArray(assetManifest.assets)) {
    throw new Error('Unsupported @moonwitness/assets manifest');
  }
  if (typeof tokenSource !== 'string' || tokenSource.length === 0) {
    throw new Error('Token source label must be a non-empty string');
  }
  if (typeof assetSourceLabel !== 'string' || assetSourceLabel.length === 0) {
    throw new Error('Asset source label must be a non-empty string');
  }
  const artifactContents = new Map();
  const assetRecords = [];
  const seenSources = new Set();

  for (const asset of assetManifest.assets) {
    const sourcePath = safeRelativePath(asset.path);
    if (seenSources.has(sourcePath)) {
      throw new Error(`Duplicate asset manifest path '${sourcePath}'`);
    }
    seenSources.add(sourcePath);
    // Source masters stay in the workspace/package for regeneration; docs only
    // receives the optimized public derivatives described by the same manifest.
    if (asset.kind === 'source') continue;
    const contents = assetSources.get(sourcePath);
    if (!contents) throw new Error(`Asset source '${sourcePath}' was not loaded`);
    const outputPath = safeRelativePath(sourcePath);
    const portable = isPortableText(outputPath) ? toPortableText(contents) : asBuffer(contents);
    artifactContents.set(outputPath, portable);
    assetRecords.push({
      source: `${assetSourceLabel}/${sourcePath}`,
      output: `${outputDirectoryRelative}/${outputPath}`,
      kind: asset.kind,
      format: asset.format,
      width: asset.width,
      height: asset.height,
      sha256: sha256(portable),
    });
  }

  const tokenPath = 'styles/tokens.css';
  if (artifactContents.has(tokenPath)) {
    throw new Error(`Brand asset path conflicts with exported design tokens '${tokenPath}'`);
  }
  const tokenBuffer = toPortableText(tokenContents);
  artifactContents.set(tokenPath, tokenBuffer);
  const staticManifest = {
    schemaVersion: 1,
    basePath: 'assets/moonwitness',
    generatedFrom: `${assetSourceLabel} and ${tokenSource}`,
    sources: {
      assetManifest: assetManifestRelative,
      assetManifestSha256: sha256(toPortableText(assetManifestContents)),
      tokens: tokenSource,
      tokensSha256: sha256(tokenBuffer),
    },
    assets: assetRecords,
    stylesheets: [
      {
        source: tokenSource,
        output: `${outputDirectoryRelative}/${tokenPath}`,
        sha256: sha256(tokenBuffer),
      },
    ],
  };
  artifactContents.set(
    generatedManifestName,
    Buffer.from(`${JSON.stringify(staticManifest, null, 2)}\n`)
  );
  return artifactContents;
}

async function collectOutputFiles(directory) {
  const files = new Set();
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return files;
    throw error;
  }
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      for (const nested of await collectOutputFiles(target)) {
        files.add(path.posix.join(entry.name, nested));
      }
    } else if (entry.isFile()) files.add(entry.name);
    else throw new Error(`Unexpected non-file in generated docs asset directory: ${target}`);
  }
  return files;
}

async function readOwnedOutputs() {
  const manifestPath = path.join(outputDirectory, generatedManifestName);
  try {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    if (
      manifest.schemaVersion !== 1 ||
      manifest.basePath !== 'assets/moonwitness' ||
      !Array.isArray(manifest.assets) ||
      !Array.isArray(manifest.stylesheets)
    ) {
      throw new Error('Generated docs asset map has an unsupported format');
    }
    const outputs = new Set([generatedManifestName]);
    for (const item of [...manifest.assets, ...manifest.stylesheets]) {
      const prefix = `${outputDirectoryRelative}/`;
      if (typeof item.output !== 'string' || !item.output.startsWith(prefix)) {
        throw new Error('Generated docs asset map contains an output outside its owned directory');
      }
      outputs.add(safeRelativePath(item.output.slice(prefix.length)));
    }
    return outputs;
  } catch (error) {
    if (error.code === 'ENOENT') return new Set();
    throw error;
  }
}

async function readUiPackageMetadata(resolvedTokenPath) {
  let currentDirectory = path.dirname(resolvedTokenPath);
  while (true) {
    const manifestPath = path.join(currentDirectory, 'package.json');
    try {
      const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
      if (manifest?.name === tokenPackageName && typeof manifest.version === 'string') {
        const relativePath = path
          .relative(currentDirectory, resolvedTokenPath)
          .replaceAll('\\', '/');
        return {
          version: manifest.version,
          relativePath,
        };
      }
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
    const parentDirectory = path.dirname(currentDirectory);
    if (parentDirectory === currentDirectory) break;
    currentDirectory = parentDirectory;
  }
  const docsManifest = JSON.parse(await readFile(docsPackageManifestPath, 'utf8'));
  const declaredVersion = docsManifest.dependencies?.[tokenPackageName];
  if (typeof declaredVersion !== 'string' || declaredVersion.length === 0) {
    throw new Error(`Could not determine installed ${tokenPackageName} version`);
  }
  return {
    version: declaredVersion,
    relativePath: tokenExportRelative,
  };
}

export async function resolveTokenSource() {
  const requireFromDocs = createRequire(docsPackageManifestPath);
  const tokenFilePath = requireFromDocs.resolve(tokenExportSpecifier);
  const { version, relativePath } = await readUiPackageMetadata(tokenFilePath);
  return {
    filePath: tokenFilePath,
    sourceLabel: `npm:${tokenPackageName}@${version}/${relativePath}`,
  };
}

async function readAssetsPackageMetadata(resolvedManifestPath) {
  let currentDirectory = path.dirname(resolvedManifestPath);
  while (true) {
    const manifestPath = path.join(currentDirectory, 'package.json');
    try {
      const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
      if (manifest?.name === assetsPackageName && typeof manifest.version === 'string') {
        return manifest.version;
      }
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
    const parentDirectory = path.dirname(currentDirectory);
    if (parentDirectory === currentDirectory) break;
    currentDirectory = parentDirectory;
  }
  const boardManifest = JSON.parse(
    await readFile(path.join(rootDirectory, 'apps/board/package.json'), 'utf8')
  );
  const declaredVersion = boardManifest.dependencies?.[assetsPackageName];
  if (typeof declaredVersion !== 'string' || declaredVersion.length === 0) {
    throw new Error(`Could not determine installed ${assetsPackageName} version`);
  }
  return declaredVersion;
}

export async function resolveAssetSource() {
  const version = await readAssetsPackageMetadata(assetsManifestPath);
  return {
    filePath: assetsManifestPath,
    sourceLabel: `npm:${assetsPackageName}@${version}/${assetManifestRelative}`,
  };
}

async function loadArtifactContents() {
  const manifestPath = path.join(packageRoot, assetManifestRelative);
  const assetManifestContents = await readFile(manifestPath);
  const assetManifest = JSON.parse(assetManifestContents.toString('utf8'));
  const assetSources = new Map();
  for (const asset of assetManifest.assets) {
    const sourcePath = safeRelativePath(asset.path);
    // Source masters stay in the upstream package for regeneration; the published
    // package omits them, so docs export only what the manifest marks as published.
    if (asset.kind === 'source') continue;
    assetSources.set(sourcePath, await readFile(path.join(packageRoot, sourcePath)));
  }
  const { filePath: tokenFilePath, sourceLabel: tokenSource } = await resolveTokenSource();
  const { sourceLabel: assetSourceLabel } = await resolveAssetSource();
  const tokenContents = await readFile(tokenFilePath);
  return createDocAssetArtifacts({
    assetManifest,
    assetManifestContents,
    assetSources,
    tokenContents,
    assetSourceLabel,
    tokenSource,
  });
}

export async function exportDocAssets({ check = false } = {}) {
  const artifacts = await loadArtifactContents();
  const expected = new Set(artifacts.keys());
  const currentFiles = await collectOutputFiles(outputDirectory);
  const ownedFiles = await readOwnedOutputs();
  const untrackedFiles = [...currentFiles].filter(
    (file) => !ownedFiles.has(file) && !expected.has(file)
  );
  if (untrackedFiles.length) {
    throw new Error(
      `Untracked files in generated docs assets: ${untrackedFiles.join(', ')}. Keep hand-authored files outside '${outputDirectoryRelative}'.`
    );
  }

  const staleFiles = [...currentFiles].filter((file) => !expected.has(file));
  const differences = [];
  for (const [relativePath, contents] of artifacts) {
    const target = resolveInsideOutput(relativePath);
    let current;
    try {
      current = await readFile(target);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    const comparable = current && isPortableText(relativePath) ? toPortableText(current) : current;
    if (comparable?.equals(contents)) continue;
    differences.push(relativePath);
    if (!check) {
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, contents);
    }
  }
  if (staleFiles.length) {
    differences.push(...staleFiles.map((file) => `stale:${file}`));
    if (!check) {
      for (const staleFile of staleFiles) {
        await rm(resolveInsideOutput(staleFile));
      }
    }
  }
  if (check && differences.length) {
    throw new Error(
      `Static docs assets are stale: ${differences.join(', ')}. Run bun run assets:export:docs.`
    );
  }
  return { assetCount: artifacts.size - 2, changedCount: differences.length };
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : undefined;
if (invokedPath === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  exportDocAssets({ check })
    .then(({ assetCount, changedCount }) => {
      const action = check ? 'Verified' : 'Exported';
      process.stdout.write(
        `${action} ${assetCount} design assets and one token stylesheet; ${changedCount} file(s) ${check ? 'stale' : 'updated'}.\n`
      );
    })
    .catch((error) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
