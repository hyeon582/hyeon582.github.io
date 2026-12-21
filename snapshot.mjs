// Run node snapshot.mjs after npm run build to refresh the raw branch preview.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
const html = readFileSync('dist/index.html', 'utf8');
mkdirSync('static', {recursive:true});
for (const ext of ['js','css']) {
  const asset = [...html.matchAll(/"(\/assets\/[^"]+)"/g)].find(([_,path])=>path.endsWith('.'+ext))[1];
  const source = readFileSync('dist'+asset,'utf8');
  writeFileSync('static/app.'+ext, source.replaceAll('/lab-', '/static/lab-'));
}
for (let i=0;i<3;i++) copyFileSync('dist/lab-'+i+'.svg','static/lab-'+i+'.svg');
