import test from 'node:test';
import assert from 'node:assert/strict';
import {createStorefront, reviewStats, ratingSummary, reviewsSection, benefitStrip, productSpecs} from '../storefront.js';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
test('homepage and navigation render without browser globals or API',()=>{const r=createStorefront();const h=r.home();assert.match(h,/O SEU LIMITE/);assert.match(h,/Mais vendidas/);assert.match(h,/Essenciais para musculação/);assert.match(h,/Treino em casa/);assert.equal((h.match(/class="card"/g)||[]).length,12);assert.match(r.navigation(),/Todas as categorias/);for(const [,name] of h.matchAll(/src="(assets\/[^"]+)"/g))assert.ok(existsSync(resolve(name)),name)});
test('favorites are reflected in rendered card',()=>{const r=createStorefront(()=>['halter-sextavado']);assert.match(r.home(),/aria-pressed="true"/)});
test('built HTML has a complete storefront without JavaScript', {skip:!existsSync('dist/index.html')},()=>{const h=readFileSync('dist/index.html','utf8');assert.match(h,/name="sportgym-deployment" content="static"/);assert.match(h,/O SEU LIMITE/);assert.match(h,/Mais vendidas/);assert.equal((h.match(/class="card"/g)||[]).length,12);assert.ok(existsSync('dist/storefront.js'));assert.ok(!existsSync('dist/server.js'));assert.ok(!existsSync('dist/admin.html'))});

test('new product has zero real reviews and separate review section',()=>{const p={id:'halter-sextavado'};assert.deepEqual(reviewStats(p).distribution.map(x=>x.count),[0,0,0,0,0]);assert.match(ratingSummary(p),/0 avaliações/);assert.match(ratingSummary(p),/href="#avaliacoes"/);assert.match(reviewsSection(p),/Este produto ainda não tem avaliações/);assert.match(reviewsSection(p),/id="avaliacoes"/)});
test('rating stats use actual valid data and escape review text',()=>{const p={reviews:[{rating:5,author:'<img>',comment:'<script>'},{rating:3},{rating:9}]};assert.equal(reviewStats(p).count,2);assert.equal(reviewStats(p).average,4);assert.match(reviewsSection(p),/&lt;script&gt;/);assert.doesNotMatch(reviewsSection(p),/<script>/)});
test('built home no longer includes announcement strip', {skip:!existsSync('dist/index.html')},()=>{const h=readFileSync('dist/index.html','utf8');assert.doesNotMatch(h,/Loja em demonstração · Catálogo/);assert.match(h,/<svg class="bag-icon"/)});

test('product layout preserves all purchase controls and viewport responsive gallery',()=>{const js=readFileSync('app.js','utf8'),css=readFileSync('styles.css','utf8');assert.match(js,/document\.documentElement\.classList\.add\('product-page'\)/);assert.match(js,/gallery-with-thumbs/);assert.match(css,/100dvh - 140px/);assert.match(css,/\.product-page \.main-photo #main-image img\{object-fit:contain\}/);for(const text of ['Comprar agora','Adicionar à sacola','Calcule o frete e o prazo de entrega','Quantidade'])assert.ok(js.includes(text));});

test('department navigation is hidden only on product pages',()=>{const css=readFileSync('styles.css','utf8');assert.match(css,/\.product-page header \.nav\{display:none\}/)});

test('product page has no breadcrumb navigation',()=>{const js=readFileSync('app.js','utf8');assert.doesNotMatch(js,/<nav class="crumb"/)});

test('benefits strip contains four icons and avoids unconfirmed commercial terms',()=>{const h=benefitStrip();assert.equal((h.match(/class="benefit-item"/g)||[]).length,4);assert.equal((h.match(/<svg /g)||[]).length,4);assert.doesNotMatch(h,/FRETE GRÁTIS|12X|5% OFF/);assert.match(createStorefront().home(),/class="benefit-strip"/)});
test('quick product specifications are directly after shipping, and use selected variant',()=>{const js=readFileSync('app.js','utf8');assert.match(js,/<\/form><p id="shipping-result"[^>]*><\/p><\/div>'\+productSpecs\(p,variant\)/);const h=productSpecs({name:'Halter',category:'Musculação',weights:['2 kg','10 kg']},'2 kg');assert.match(h,/2 kg/);assert.doesNotMatch(h,/10 kg/);assert.match(h,/<details class="quick-specs" open>/)});
