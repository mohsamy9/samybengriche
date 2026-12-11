// Builds the site into dist/ at the repository root:
// 1. the client bundle (index.html and assets/),
// 2. the page rendered on the server, written into dist/index.html so it reads
//    without scripting (the client then hydrates it),
// 3. the static files kept at the repository root: images, secondary pages,
//    their stylesheets, robots.txt and sitemap.xml.
import {build} from 'vite';
import {readFile, writeFile, rm, cp} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, resolve} from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const out = resolve(root, 'dist');

await build({root: here, logLevel: 'warn'});
await build({
  root: here,
  logLevel: 'warn',
  build: {ssr: 'src/entry-server.tsx', outDir: resolve(here, '.ssr'), emptyOutDir: true},
  ssr: {noExternal: [/^@astryxdesign\//, /^@stylexjs\//]},
});
const {render} = await import(pathToFileURL(resolve(here, '.ssr/entry-server.js')).href);
const html = await readFile(resolve(out, 'index.html'), 'utf8');
await writeFile(resolve(out, 'index.html'), html.replace('<!--app-->', render()));
await rm(resolve(here, '.ssr'), {recursive: true, force: true});

const STATIC = [
  'img', '404.html', 'privacy.html', 'terms.html', 'thank-you.html',
  'styles.css', 'tokens.css', 'base.css', 'robots.txt', 'sitemap.xml',
];
for (const f of STATIC) await cp(resolve(root, f), resolve(out, f), {recursive: true});
console.log('built the site into dist/');
