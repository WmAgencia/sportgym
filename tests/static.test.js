import test from 'node:test';
import assert from 'node:assert/strict';
import {createStorefront} from '../storefront.js';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
test('homepage and navigation render without browser globals or API',()=>{const r=createStorefront();const h=r.home();assert.match(h,/O SEU LIMITE/);assert.match(h,/Mais vendidas/);assert.match(h,/Essenciais para musculação/);assert.match(h,/Treino em casa/);assert.equal((h.match(/class="card"/g)||[]).length,12);assert.match(r.navigation(),/Todas as categorias/);for(const [,name] of h.matchAll(/src="(assets\/[^"]+)"/g))assert.ok(existsSync(resolve(name)),name)});
test('favorites are reflected in rendered card',()=>{const r=createStorefront(()=>['halter-sextavado']);assert.match(r.home(),/aria-pressed="true"/)});
test('built HTML has a complete storefront without JavaScript', {skip:!existsSync('dist/index.html')},()=>{const h=readFileSync('dist/index.html','utf8');assert.match(h,/name="sportgym-deployment" content="static"/);assert.match(h,/O SEU LIMITE/);assert.match(h,/Mais vendidas/);assert.equal((h.match(/class="card"/g)||[]).length,12);assert.ok(existsSync('dist/storefront.js'));assert.ok(!existsSync('dist/server.js'));assert.ok(!existsSync('dist/admin.html'))});
