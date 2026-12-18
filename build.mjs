// Builds index.html (one self-contained file) from src/. Run: npx --yes esbuild@0.28.2 --version >/dev/null && node build.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const js = execFileSync('npx', ['--yes', 'esbuild@0.28.2', 'src/app.jsx', '--bundle', '--format=iife',
  '--jsx-factory=React.createElement', '--jsx-fragment=React.Fragment', '--target=es2019', '--charset=utf8'], { encoding: 'utf8' });
const css = readFileSync('src/styles.css', 'utf8');
const html = readFileSync('src/template.html', 'utf8')
  .replace('/*__CSS__*/', () => css)
  .replace('/*__JS__*/', () => js.replace(/<\/script/gi, '<\\/script'));
writeFileSync('index.html', html);
console.log('index.html written:', html.length, 'bytes');
