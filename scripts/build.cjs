const { buildSync } = require('esbuild');
const { mkdirSync, readFileSync, writeFileSync, rmSync } = require('node:fs');
const { resolve } = require('node:path');

const root = resolve(__dirname, '..');
rmSync(resolve(root, 'dist'), { recursive: true, force: true });
mkdirSync(resolve(root, 'dist'), { recursive: true });
const result = buildSync({
  absWorkingDir: root,
  entryPoints: ['index.jsx'],
  outdir: 'dist',
  entryNames: 'app-[hash]',
  bundle: true,
  minify: true,
  metafile: true,
  loader: { '.svg': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
});
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const entry = Object.entries(result.metafile.outputs).find(([, output]) => output.entryPoint)[0];
writeFileSync(resolve(root, 'dist/index.html'), html.replace('src="index.jsx"', `src="./${entry.replace(/^dist\//, '')}"`));
