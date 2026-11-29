import {categories,collections,money,byId} from './catalog.js';
export function createStorefront(getFavorites=()=>[]){
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(key,val)=>'index.html?'+new URLSearchParams({[key]:val});
const productUrl=id=>url('produto',id);
const categoryUrl=name=>url('categoria',name);
const button=(label,link,theme='')=>'<a class="pill '+theme+'" href="'+escape(link)+'">'+escape(label)+'</a>';
const favoriteButton=p=>'<button class="favorite icon" data-action="favorite" data-id="'+p.id+'" aria-label="Favoritar '+escape(p.name)+'" aria-pressed="'+getFavorites().includes(p.id)+'">'+(getFavorites().includes(p.id)?'♥':'♡')+'</button>';
const illustration=(p,cls='')=>p.customImage?'<img class="'+cls+'" src="'+escape(p.customImage)+'" alt="'+escape(p.name)+'">':p.asset?'<img class="'+cls+'" src="assets/'+p.asset+'.svg" alt="'+escape(p.name)+'">':'<span class="photo-missing">Imagem pendente de exportação</span>';
const photo=(name,alt,cls='')=>'<div class="photo-slot '+cls+'"><img src="assets/'+name+'.svg" alt="'+escape(alt)+' — ilustração editorial"></div>';
const card=p=>'<article class="card"><div class="card-media"><span class="tag">'+(p.badge||'Seleção')+'</span><a class="picture" href="'+productUrl(p.id)+'" aria-label="Ver '+escape(p.name)+'">'+illustration(p)+'</a>'+favoriteButton(p)+'</div><div class="card-info"><span class="muted">'+escape(p.category)+'</span><h3><a href="'+productUrl(p.id)+'">'+escape(p.name)+'</a></h3><strong class="price">'+money(p.price)+'</strong><div class="between"><a href="'+productUrl(p.id)+'">Ver produto</a><button class="add" data-action="add" data-id="'+p.id+'" '+(p.stock===0?'disabled':'')+' aria-label="Adicionar '+escape(p.name)+' à sacola">+</button></div></div></article>';
const grid=list=>{const available=list.filter(Boolean);return available.length?'<div class="grid">'+available.map(card).join('')+'</div>':'<p class="empty">Novos produtos serão disponibilizados em breve.</p>'};
const section=(title,subtitle,items,link)=>'<section class="section"><div class="between section-heading"><div><h2>'+escape(title)+'</h2><p>'+escape(subtitle)+'</p></div>'+button('Ver todos →',link)+'</div>'+grid(items)+'</section>';
const collection=(c,link)=>section(c.title,c.subtitle,c.ids.map(byId),link);
const navigation=()=>'<a href="index.html#categorias">☰ &nbsp; Todas as categorias</a>'+categories.map(([name])=>'<a href="'+categoryUrl(name)+'">'+name+'</a>').join('')+'<a href="'+categoryUrl('Ofertas')+'">Ofertas</a>';
const home=()=>'<section class="hero"><div class="hero-copy"><span class="eyebrow">01 / COLEÇÃO PERFORMANCE</span><h1>O SEU LIMITE<br>É SÓ O COMEÇO.</h1><p>Equipamentos e acessórios para quem<br>leva a evolução a sério.</p>'+button('EXPLORE A COLEÇÃO →','#categorias','light')+'<span class="slides">01 ━━━ &nbsp; 02 &nbsp; 03</span></div>'+photo('hero','Fotografia editorial','hero-photo')+'</section>'+benefitStrip()+'<section id="categorias" class="section"><div class="between section-heading"><div><span class="eyebrow">01 / DEPARTAMENTOS</span><h2>Encontre seu próximo desafio</h2></div>'+button('Ver categorias →',categoryUrl('Todos'))+'</div><div class="categories">'+categories.map(([name,asset])=>'<a class="category" href="'+categoryUrl(name)+'"><div class="category-image"><img src="assets/cat-'+asset+'.svg" alt=""></div>'+name+'</a>').join('')+'</div></section>'+collection(collections[0],categoryUrl('Todos'))+collection(collections[1],categoryUrl('Musculação'))+'<section class="offer"><div class="offer-copy"><span class="eyebrow">SPORT GYM / SELEÇÃO ESPECIAL</span><h2>SEU PRÓXIMO NÍVEL.<br>POR MENOS.</h2><p>Encontre ofertas em equipamentos e acessórios selecionados.</p>'+button('Explorar ofertas →',categoryUrl('Ofertas'),'dark')+'</div>'+photo('offer','Fotografia da campanha')+'</section>'+collection(collections[2],categoryUrl('Treino em casa'));

return {escape,url,productUrl,categoryUrl,button,favoriteButton,illustration,photo,card,grid,section,collection,navigation,home};
}

/** Avaliações são dados reais cadastrados; nunca gerar notas fictícias. */
export function reviewStats(product){
  const reviews=(Array.isArray(product?.reviews)?product.reviews:[]).filter(r=>r&&Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5);
  const count=reviews.length,average=count?reviews.reduce((n,r)=>n+r.rating,0)/count:0;
  return {count,average,reviews,distribution:[5,4,3,2,1].map(stars=>({stars,count:reviews.filter(r=>r.rating===stars).length}))};
}
const safeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const starsSvg=average=>'<span class="rating-stars" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="'+(average>=i+1?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.3.9-4.55 4.4 1.08 6.2L12 17.3l-5.63 2.9 1.08-6.2L2.9 9.6l6.3-.9L12 3Z"/></svg>').join('')+'</span>';
const countLabel=n=>n+' '+(n===1?'avaliação':'avaliações');
const formatRating=n=>n.toFixed(1).replace('.',',');
export function ratingSummary(product){const {count,average}=reviewStats(product);return '<a class="rating-inline" href="#avaliacoes" aria-label="'+(count?formatRating(average)+' de 5 estrelas':'Ainda sem nota')+', '+countLabel(count)+'">'+starsSvg(average)+'<strong>'+formatRating(average)+'</strong><span class="rating-divider">·</span><span class="rating-link">'+countLabel(count)+'</span></a>'}
export function reviewsSection(product){const {count,average,reviews,distribution}=reviewStats(product);return '<section id="avaliacoes" class="reviews" aria-labelledby="reviews-title"><div class="section-heading"><h2 id="reviews-title">Avaliações do produto</h2><p>Veja o que os clientes acharam deste produto.</p></div><div class="reviews-overview"><div class="review-score"><div class="review-number">'+formatRating(average)+'<span> / 5</span></div>'+starsSvg(average)+'<p>'+countLabel(count)+'</p>'+(count?'':'<span class="note">Ainda sem nota</span>')+'</div><div class="review-bars">'+distribution.map(r=>'<div class="review-bar-row"><span>'+r.stars+' <span aria-hidden="true">★</span></span><div class="review-bar" role="meter" aria-label="'+r.stars+' estrelas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+(count?Math.round(r.count/count*100):0)+'"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect width="'+(count?Math.round(r.count/count*100):0)+'" height="6" rx="2" fill="currentColor"/></svg></div><span>'+r.count+'</span></div>').join('')+'</div></div>'+(count?'<div class="review-list">'+reviews.map(r=>'<article class="review-item">'+starsSvg(r.rating)+'<strong>'+safeText(r.author||'Cliente')+'</strong><p>'+safeText(r.comment)+'</p></article>').join('')+'</div>':'<div class="review-empty"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M20 4H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4l4 4 4-4h4a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1Z"/><path d="M7 9h10M7 13h6"/></svg><div><strong>Este produto ainda não tem avaliações.</strong><p>As avaliações dos clientes aparecerão aqui.</p></div></div>')+'</section>'}

/** Shared visual strip; commercial conditions must be confirmed before publishing specific offers. */
export function benefitStrip(){
 const benefits=[
  ['<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>','COMPRA PROTEGIDA','Informações e suporte'],
  ['<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 15h4"/>','PAGAMENTO','Consulte as condições'],
  ['<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>','ENTREGA','Consulte o frete pelo CEP'],
  ['<path d="M3 12a9 9 0 0 1 18 0v5a3 3 0 0 1-3 3h-3M3 12v4a2 2 0 0 0 2 2h2v-7H5a2 2 0 0 0-2 2M21 12v4a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2"/>','ATENDIMENTO','Suporte Sport Gym']
 ];
 return '<section class="benefit-strip" aria-label="Benefícios da Sport Gym">'+benefits.map(([icon,title,sub])=>'<div class="benefit-item"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg><div><strong>'+title+'</strong><span>'+sub+'</span></div></div>').join('')+'</section>';
}
export function productSpecs(product,variant){
 const entries=[['Modelo',product.name],['Categoria',product.category],...(product.weights?[['Peso',variant]]:[]),['Venda','Unidade']];
 return '<details class="quick-specs" open><summary>Especificações <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><dl id="quick-specs-list">'+entries.map(([label,value])=>'<div><dt>'+safeText(label)+'</dt><dd>'+safeText(value)+'</dd></div>').join('')+'</dl></details>';
}
