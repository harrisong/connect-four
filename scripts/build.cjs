const { buildSync } = require('esbuild');
const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

const root = resolve(__dirname, '..');
mkdirSync(resolve(root, 'dist'), { recursive: true });
buildSync({
  absWorkingDir: root,
  entryPoints: ['index.jsx'],
  outfile: 'dist/app.js',
  bundle: true,
  minify: true,
  loader: { '.svg': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
});
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
writeFileSync(resolve(root, 'dist/index.html'), html.replace('src="index.jsx"', 'src="./app.js"'));
