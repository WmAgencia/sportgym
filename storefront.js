import {categories,collections,products,money,byId} from './catalog.js';
export function createStorefront(getFavorites=()=>[]){
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(key,val)=>'index.html?'+new URLSearchParams({[key]:val});
const productUrl=id=>url('produto',id);
const categoryUrl=name=>url('categoria',name);
const button=(label,link,theme='')=>'<a class="pill '+theme+'" href="'+escape(link)+'">'+escape(label)+'</a>';
const favoriteButton=p=>'<button class="favorite icon" data-action="favorite" data-id="'+p.id+'" aria-label="Favoritar '+escape(p.name)+'" aria-pressed="'+getFavorites().includes(p.id)+'">'+(getFavorites().includes(p.id)?'♥':'♡')+'</button>';
const illustration=(p,cls='')=>p.customImage?productImage(p.customImage,p.name,cls):p.asset?'<img class="'+cls+'" src="assets/'+p.asset+'.svg" alt="'+escape(p.name)+'">':'<span class="photo-missing">Imagem pendente de exportação</span>';
const photo=(name,alt,cls='')=>'<div class="photo-slot '+cls+'"><img src="assets/'+name+'.svg" alt="'+escape(alt)+' — ilustração editorial"></div>';

const card=p=>{
 const {count,average}=reviewStats(p),href=productUrl(p.id),origin=p.reviewSource?' · Shopee':'';
 return '<article class="card"><div class="card-media'+(p.customImage?' card-media-photo':'')+'"><a class="picture" href="'+href+'" aria-label="Ver '+escape(p.name)+'">'+illustration(p)+'</a>'+favoriteButton(p)+'</div><div class="card-info"><span class="card-category">'+escape(p.category)+'</span><h3><a href="'+href+'">'+escape(p.name)+'</a></h3><a class="card-rating" href="'+href+'#avaliacoes" aria-label="'+escape((count?formatRating(average)+' de 5 estrelas, '+countLabel(count):'Sem avaliações')+origin)+'">'+starsSvg(average)+'<span class="card-rating-count">'+(count?'<b>'+formatRating(average)+'</b> <span>('+count+')</span>':'<span>0</span>')+'</span></a>'+(p.reviewSource?'<span class="card-review-source">Avaliações da Shopee</span>':'')+(p.disclosure?'<span class="product-card-disclosure">Produto independente</span>':'')+'<div class="card-purchase"><strong class="price">'+money(p.price)+'</strong>'+(p.stock===0?'<button class="card-buy" disabled>Indisponível</button>':'<a class="card-buy" href="'+href+'" data-action="buy-card" data-id="'+escape(p.id)+'" aria-label="Comprar '+escape(p.name)+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/></svg>Comprar</a>')+'</div></div></article>';
};
const grid=list=>{const available=list.filter(Boolean);return available.length?'<div class="grid">'+available.map(card).join('')+'</div>':'<p class="empty">Novos produtos serão disponibilizados em breve.</p>'};
const section=(title,subtitle,items,link)=>'<section class="section"><div class="between section-heading"><div><h2>'+escape(title)+'</h2><p>'+escape(subtitle)+'</p></div>'+button('Ver todos →',link)+'</div>'+grid(items)+'</section>';
const collection=(c,link)=>section(c.title,c.subtitle,c.ids.map(byId),link);
const navigation=()=>'<a href="index.html#categorias">☰ &nbsp; Todas as categorias</a>'+categories.map(([name])=>'<a href="'+categoryUrl(name)+'">'+name+'</a>').join('')+'<a href="'+categoryUrl('Ofertas')+'">Ofertas</a>';

const home=()=>{
 const homeCategories=[...categories.map(([name,asset])=>[name,'cat-'+asset]),['Cardio','rope'],['Mobilidade','roller']];
 const featured=products.filter(p=>p.badge==='Destaque');
 const first=[...featured,...products.filter(p=>!featured.includes(p))].slice(0,6);
 const remaining=products.filter(p=>!first.includes(p));
 const shelf=(title,items,link)=>'<section class="section home-shelf"><div class="between home-shelf-head"><h2>'+escape(title)+'</h2><a href="'+escape(link)+'">Ver todos <span aria-hidden="true">→</span></a></div>'+grid(items)+'</section>';
 return '<div class="marketplace-home"><section class="home-campaign" aria-label="Campanhas Sport Gym"><a class="home-hero" href="'+categoryUrl('Todos')+'"><div class="home-hero-copy"><span class="home-kicker">BLACK FRIDAY SPORT GYM</span><h1>O SEU LIMITE<br>É SÓ O COMEÇO.</h1><p>Equipamentos para evoluir no seu treino.</p><span class="home-cta">Explore a coleção <span aria-hidden="true">→</span></span></div>'+photo('hero','Equipamentos esportivos','home-hero-image')+'</a><div class="home-side-banners"><a class="home-mini home-mini-offer" href="'+categoryUrl('Ofertas')+'"><div><span class="home-kicker">BLACK FRIDAY</span><h2>Confira as<br>ofertas</h2><span class="home-mini-link">Ver seleção →</span></div><img src="assets/dumbbell.svg" alt=""></a><a class="home-mini home-mini-training" href="'+categoryUrl('Treino em casa')+'"><div><span class="home-kicker">SEU ESPAÇO. SEU RITMO.</span><h2>Treine em casa</h2><span class="home-mini-link">Explorar →</span></div><img src="assets/bands.svg" alt=""></a></div></section><section id="categorias" class="home-departments" aria-label="Categorias"><div class="home-category-grid">'+homeCategories.map(([name,asset])=>'<a class="home-category" href="'+categoryUrl(name)+'"><span class="home-category-icon"><img src="assets/'+asset+'.svg" alt=""></span><span>'+escape(name)+'</span></a>').join('')+'</div></section>'+shelf('Produtos em destaque',first,categoryUrl('Todos'))+'<a class="home-promo" href="'+categoryUrl('Ofertas')+'"><div><span class="home-kicker">SPORT GYM</span><h2>BLACK FRIDAY</h2><p>Seu próximo nível começa aqui.</p></div><img src="assets/offer.svg" alt=""><span class="home-cta">Confira as ofertas →</span></a>'+shelf('Explore mais produtos',remaining,categoryUrl('Todos'))+benefitStrip()+'</div>';
};


return {escape,url,productUrl,categoryUrl,button,favoriteButton,illustration,photo,card,grid,section,collection,navigation,home};
}

/** Avaliações são dados reais cadastrados; nunca gerar notas fictícias. */
export function reviewStats(product){
  const reviews=(Array.isArray(product?.reviews)?product.reviews:[]).filter(r=>r&&Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5);
  const count=reviews.length,average=count?reviews.reduce((n,r)=>n+r.rating,0)/count:0;
  return {count,average,reviews,distribution:[5,4,3,2,1].map(stars=>({stars,count:reviews.filter(r=>r.rating===stars).length}))};
}
const safeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const supplierImage=url=>typeof url==='string'&&/^https:\/\/down-br\.img\.susercontent\.com\/file\/[a-z0-9-]+$/i.test(url);
export function productImage(src,alt,cls=''){return '<span class="product-image-wrap"><img class="'+safeText(cls)+'" src="'+safeText(src)+'" alt="'+safeText(alt)+'" '+(supplierImage(src)?'data-supplier-image referrerpolicy="no-referrer"':'')+'><span class="product-image-error" hidden>Foto indisponível</span></span>'}
const starsSvg=average=>'<span class="rating-stars" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="'+(average>=i+1?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.3.9-4.55 4.4 1.08 6.2L12 17.3l-5.63 2.9 1.08-6.2L2.9 9.6l6.3-.9L12 3Z"/></svg>').join('')+'</span>';
const countLabel=n=>n+' '+(n===1?'avaliação':'avaliações');
const formatRating=n=>n.toFixed(1).replace('.',',');
export function ratingSummary(product){const {count,average}=reviewStats(product);return '<a class="rating-inline" href="#avaliacoes" aria-label="'+(count?formatRating(average)+' de 5 estrelas':'Ainda sem nota')+', '+countLabel(count)+'">'+starsSvg(average)+'<strong>'+formatRating(average)+'</strong><span class="rating-divider">·</span><span class="rating-link">'+countLabel(count)+(product.reviewSource?' da Shopee':'')+'</span></a>'}

const reviewOrders=[['useful','Mais úteis'],['recent','Mais recentes'],['old','Mais antigas'],['high','Maiores notas'],['low','Menores notas']];
const reviewDate=r=>{const t=Date.parse(r.date||'');return Number.isFinite(t)?t:0};
const helpfulCount=r=>Number.isSafeInteger(r.helpful)&&r.helpful>=0?r.helpful:0;
function mediaFor(r){return (Array.isArray(r.media)?r.media:[]).filter(m=>m&&['image','video'].includes(m.type)&&typeof m.src==='string'&&((/^assets\/[a-zA-Z0-9._-]+\.(png|webp|jpe?g|mp4|webm)$/i.test(m.src)&&((m.type==='video')===/\.(mp4|webm)$/i.test(m.src)))||(m.type==='image'&&supplierImage(m.src))))}
function mediaPreview(m){return m.type==='image'?'<a class="review-media" href="'+safeText(m.src)+'" target="_blank" rel="noopener noreferrer">'+productImage(m.src,'Foto enviada por cliente')+'</a>':'<video class="review-media" src="'+safeText(m.src)+'" controls preload="metadata" aria-label="Vídeo enviado por cliente"></video>'}
export function selectReviews(product,{order='useful',stars=0}={}){
 const list=reviewStats(product).reviews.map((review,index)=>({review,index})).filter(({review})=>!stars||review.rating===stars);
 const compare={useful:(a,b)=>helpfulCount(b.review)-helpfulCount(a.review)||reviewDate(b.review)-reviewDate(a.review),recent:(a,b)=>reviewDate(b.review)-reviewDate(a.review),old:(a,b)=>reviewDate(a.review)-reviewDate(b.review),high:(a,b)=>b.review.rating-a.review.rating,low:(a,b)=>a.review.rating-b.review.rating}[order]||(()=>0);
 return list.sort((a,b)=>compare(a,b)||a.index-b.index).map(x=>x.review);
}
export function reviewsSection(product,{order='useful',stars=0,limit=3,mediaLimit=4}={}){
 const {count,average,reviews,distribution}=reviewStats(product),selected=selectReviews(product,{order,stars});
 const recommendations=reviews.filter(r=>typeof r.recommended==='boolean'),yes=recommendations.filter(r=>r.recommended).length,percent=recommendations.length?Math.round(yes/recommendations.length*100):0;
 const media=reviews.flatMap(mediaFor);
 const pct=n=>count?Math.round(n/count*100):0;
 const comment=r=>'<article class="review-item"><strong class="review-author">'+safeText(r.author||'Cliente')+'</strong><div class="review-meta">'+starsSvg(r.rating)+'<span class="sr-only">'+r.rating+' de 5 estrelas</span>'+(reviewDate(r)?'<span>Avaliado em '+safeText(new Intl.DateTimeFormat('pt-BR',{dateStyle:'long',timeZone:'UTC'}).format(new Date(reviewDate(r))))+'</span>':'')+(r.variant?'<span>Variação no fornecedor: '+safeText(r.variant)+'</span>':'')+'</div>'+(r.comment?'<p>'+safeText(r.comment)+'</p>':'')+(mediaFor(r).length?'<div class="review-media-grid">'+mediaFor(r).map(mediaPreview).join('')+'</div>':'')+'<div class="review-helpful"><span>'+helpfulCount(r)+' '+(helpfulCount(r)===1?'pessoa achou esta avaliação útil':'pessoas acharam esta avaliação útil')+'</span></div></article>';
 return '<section id="avaliacoes" class="reviews reviews-marketplace" aria-labelledby="reviews-title"><aside class="reviews-sidebar"><h2 id="reviews-title">Avaliações de clientes</h2><div class="review-summary"><div class="review-number">'+formatRating(average)+'</div>'+starsSvg(average)+'<p>'+ (product.reviewSource?'Importadas: ':'Total de ')+countLabel(count)+'</p>'+(count?'':'<span class="note">Ainda sem nota</span>')+'</div>'+(product.reviewSource?'<p class="review-source">'+safeText(product.reviewSource)+(product.sourceUrl&&/^https:\/\/shopee\.com\.br\/product\/\d+\/\d+$/.test(product.sourceUrl)?' <a href="'+safeText(product.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Ver anúncio original</a>':'')+'</p>':'')+'<div class="review-bars" aria-label="Distribuição de avaliações">'+distribution.map(r=>'<button type="button" class="review-bar-row" data-action="review-filter" data-stars="'+r.stars+'" aria-pressed="'+(stars===r.stars)+'" '+(!r.count?'disabled':'')+'><span>'+r.stars+' '+(r.stars===1?'estrela':'estrelas')+'</span><div class="review-bar" role="meter" aria-label="'+r.stars+' estrelas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct(r.count)+'"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect width="'+pct(r.count)+'" height="6" rx="2" fill="currentColor"/></svg></div><span>'+pct(r.count)+'%</span></button>').join('')+'</div>'+(stars?'<button class="review-clear" data-action="review-filter" data-stars="0">Ver todas as avaliações</button>':'')+'<div class="review-recommend"><h3>Recomendação do produto</h3>'+(recommendations.length?'<p><strong>'+percent+'%</strong> dos clientes recomendam este produto.</p><p><strong>'+(100-percent)+'%</strong> não recomendam.</p>':'<p class="muted">Ainda não há recomendações registradas.</p>')+'</div>'+(count&&typeof product.reviewSummary==='string'&&product.reviewSummary.trim()?'<div class="review-summary-text"><h3>Resumo das avaliações</h3><p>'+safeText(product.reviewSummary)+'</p></div>':'')+'</aside><div class="reviews-content"><div class="reviews-heading"><h3>Avaliações com imagens e vídeos</h3><label class="review-order">Ordenar por <select id="review-order" '+(!count?'disabled':'')+'>'+reviewOrders.map(([key,label])=>'<option value="'+key+'" '+(order===key?'selected':'')+'>'+label+'</option>').join('')+'</select></label></div>'+(media.length?'<div class="review-media-grid">'+media.slice(0,mediaLimit).map(mediaPreview).join('')+'</div>'+(media.length>mediaLimit?'<button class="review-more" data-action="review-media-more">Mais fotos e vídeos</button>':''):'<div class="review-media-empty">Nenhuma foto ou vídeo enviado.</div>')+'<div class="review-list-heading"><h3>Principais avaliações</h3>'+(stars?'<span>'+stars+' '+(stars===1?'estrela':'estrelas')+'</span>':'')+'</div>'+(selected.length?'<div class="review-list">'+selected.slice(0,limit).map(comment).join('')+'</div>':'<div class="review-empty"><div><strong>'+(!count?'Este produto ainda não tem avaliações.':'Nenhuma avaliação neste filtro.')+'</strong><p>'+(!count?'As avaliações dos clientes aparecerão aqui.':'Selecione outra nota para ver os comentários.')+'</p></div></div>')+(selected.length>limit?'<button class="review-more" data-action="review-more">Ver mais avaliações</button>':'')+'</div></section>';
}
/** Shared visual strip; commercial conditions must be confirmed before publishing specific offers. */
export function benefitStrip(){
 const benefits=[
  ['<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>','COMPRA PROTEGIDA','Informações e suporte'],
  ['<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 15h4"/>','PAGAMENTO','Consulte as condições'],
  ['<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>','ENTREGA','Consulte o frete pelo CEP'],
  ['<path d="M3 12a9 9 0 0 1 18 0v5a3 3 0 0 1-3 3h-3M3 12v4a2 2 0 0 0 2 2h2v-7H5a2 2 0 0 0-2 2M21 12v4a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2"/>','ATENDIMENTO','Suporte Sport Gym']
 ];
 return '<section class="benefit-strip" aria-label="Benefícios da Sport Gym">'+benefits.map(([icon,title,sub])=>'<div class="benefit-item"><span class="benefit-icon"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg></span><div><strong>'+title+'</strong><span>'+sub+'</span></div></div>').join('')+'</section>';
}

export function productSpecs(product,variant){
 const entries=[['Modelo',product.name],['Categoria',product.category],...(product.weights?[['Peso',variant]]:[]),...(Array.isArray(product.specs)?product.specs:[]),['Venda','Unidade']];
 return '<section class="specifications" aria-labelledby="specifications-title"><h3 id="specifications-title">Especificações</h3><dl class="specification-table">'+entries.map(([label,value])=>'<div><dt>'+safeText(label)+'</dt><dd>'+safeText(value)+'</dd></div>').join('')+'</dl></section>';
}
