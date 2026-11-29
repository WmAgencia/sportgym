import { cp, mkdir, rm, stat, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import {createStorefront} from '../storefront.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=resolve(root,'dist');
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for(const name of ['styles.css','app.js','catalog.js','storefront.js','assets']){
  await cp(resolve(root,name),resolve(dist,name),{recursive:true});
}
const {home,navigation}=createStorefront();
let html=await readFile(resolve(root,'index.html'),'utf8');
html=html.replace('</head>','<meta name="sportgym-deployment" content="static">\n</head>').replace('<div class="wrap nav-inner" id="nav"></div>','<div class="wrap nav-inner" id="nav">'+navigation()+'</div>').replace('</header>','</header>\n<div class="demo-notice">Loja em demonstração · Catálogo e valores ilustrativos · Sem cobranças reais</div>').replace('<main id="main" class="wrap main"></main>','<main id="main" class="wrap main">'+home()+'</main>');
if(!html.includes('O SEU LIMITE')||!html.includes('Mais vendidas')||!html.includes('class="card"'))throw Error('HTML da home não foi gerado.');
await writeFile(resolve(dist,'index.html'),html);
for(const name of ['index.html','app.js','styles.css','catalog.js','storefront.js']){
  if(!(await stat(resolve(dist,name))).size)throw new Error('Missing static asset: '+name);
}
console.log('Sport Gym: HTML inicial renderizado e frontend exportado em dist/.');
