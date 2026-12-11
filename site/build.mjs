// Builds the client bundle into the repository root, renders the page on the
// server, and writes the HTML into the root index.html so it reads without
// scripting; the client then hydrates it.
import {build} from 'vite';
import {readFile, writeFile, rm} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, resolve} from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
await rm(resolve(root, 'assets'), {recursive: true, force: true});
await build({root: here, logLevel: 'warn'});
await build({
  root: here,
  logLevel: 'warn',
  build: {ssr: 'src/entry-server.tsx', outDir: resolve(here, '.ssr'), emptyOutDir: true},
  ssr: {noExternal: [/^@astryxdesign\//, /^@stylexjs\//]},
});
const {render} = await import(pathToFileURL(resolve(here, '.ssr/entry-server.js')).href);
const html = await readFile(resolve(root, 'index.html'), 'utf8');
await writeFile(resolve(root, 'index.html'), html.replace('<!--app-->', render()));
await rm(resolve(here, '.ssr'), {recursive: true, force: true});
console.log('built index.html and assets/ at the repository root');
