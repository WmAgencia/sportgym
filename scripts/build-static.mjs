import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=resolve(root,'dist');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for(const name of ['index.html','styles.css','app.js','catalog.js','admin.html','admin.js','admin.css','assets']){
  await cp(resolve(root,name),resolve(dist,name),{recursive:true});
}
for(const name of ['index.html','app.js','styles.css','catalog.js']){
  if(!(await stat(resolve(dist,name))).size)throw new Error('Missing static asset: '+name);
}
console.log('Sport Gym: frontend exported to dist/; SQLite backend remains separate.');
