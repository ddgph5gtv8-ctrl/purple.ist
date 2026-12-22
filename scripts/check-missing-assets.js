/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');

const fileExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.mdx']);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (fileExtensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

const stringPattern = /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/gs;

const filesToScan = walk(srcDir);
const missing = [];

for (const file of filesToScan) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.matchAll(stringPattern);
  for (const match of matches) {
    const literal = match[0].slice(1, -1);
    if (!literal.startsWith('/images/')) continue;

    const assetPath = literal.split(/[?#]/, 1)[0];
    if (assetPath.includes('${')) continue;

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(assetPath);
    } catch {
      missing.push({ file: path.relative(root, file).replace(/\\/g, '/'), asset: assetPath });
      continue;
    }

    const resolved = path.resolve(publicDir, decodedPath.slice(1));
    if (!resolved.startsWith(`${publicDir}${path.sep}`) || !fs.existsSync(resolved)) {
      missing.push({ file: path.relative(root, file).replace(/\\/g, '/'), asset: assetPath });
    }
  }
}

if (missing.length) {
  console.error('Missing static asset references detected:');
  for (const item of missing) {
    console.error(`- ${item.file} -> ${item.asset}`);
  }
  process.exit(1);
}

console.log(`Asset validation passed: ${filesToScan.length} source files scanned, no missing /images references found.`);
