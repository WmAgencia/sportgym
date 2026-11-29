export const categories = [
['Musculação','dumbbell'],['Moda fitness','shirt'],['Corrida','shoe'],['Acessórios','glove'],['Treino em casa','bands'],['Hidratação','bottle']
];
export const products = [
{"id":"airs-pro","name":"Fone de ouvido Bluetooth Airs Pro","category":"Acessórios","price":1397,"badge":"Destaque","customImage":"https://down-br.img.susercontent.com/file/br-11134207-820lk-mtgs2adm2fb7b0","images":["https://down-br.img.susercontent.com/file/br-11134207-820lk-mtgs2adm2fb7b0","https://down-br.img.susercontent.com/file/br-11134207-820m4-mtgs2adm10qr03"],"sourceUrl":"https://shopee.com.br/product/1639485121/58268817391","disclosure":"Produto de marca independente. Não é um AirPods original da Apple.","description":"Fone de ouvido sem fio Bluetooth, com microfone integrado e estojo de carregamento, destinado a músicas, vídeos e chamadas.\n\nConteúdo informado pelo fornecedor: um par de fones, estojo de carregamento e manual. O cabo de carregamento não é garantido: o fornecedor informa que a geração 8 não o acompanha. O fornecedor não recomenda o produto para usuários de Android. Os fones podem ser abertos para teste antes do envio.\n\nProduto independente, não original da Apple. Recursos e compatibilidade não equivalem necessariamente aos de produtos Apple.","specs":[["Conexão","Bluetooth"],["Microfone","Integrado"],["Estojo","Incluído"],["Fornecedor","Dongguan Genai Technology Co., Ltd"]],"reviewSource":"Avaliações importadas do anúncio original da Shopee: apenas comentários disponíveis das gerações 6 e 8. Não são compras realizadas na Sport Gym.","reviews":[{"variant":"Airs pro 2 geração 6","author":"p*****a","date":"2026-11-12T20:04:00-03:00","rating":5,"comment":"Perfeito, qualidade muito boa, vem com tudo certinho, carregador… e chegou super rápido.","media":[{"type":"image","src":"https://down-br.img.susercontent.com/file/br-11134103-820lw-mvgoli276yo24a"}]},{"variant":"Airs pro 3 geração 8","author":"qd850fkb03","date":"2026-11-19T13:35:00-03:00","rating":5,"comment":"Qualidade do áudio:\nPERFEITA, o áudio é bem alto e tem boa qualidade\nConforto:\nmuito confortável, nao cai e nem machuca o ouvido","helpful":1,"media":[{"type":"image","src":"https://down-br.img.susercontent.com/file/br-11134103-820lx-mvqacytfkwe856"}]}]},
{id:'halter-sextavado',name:'Halter sextavado',category:'Musculação',price:8990,asset:'dumbbell',badge:'Destaque',weights:['2 kg','5 kg','8 kg','10 kg']},
{id:'garrafa-termica',name:'Garrafa térmica sport',category:'Hidratação',price:6990,asset:'bottle',badge:'Destaque'},
{id:'camiseta-performance',name:'Camiseta performance',category:'Moda fitness',price:7990,asset:'shirt',badge:'Destaque'},
{id:'kit-mini-bands',name:'Kit mini bands',category:'Treino em casa',price:4990,asset:'bands',badge:'Destaque'},
{id:'kettlebell',name:'Kettlebell emborrachado',category:'Pesos livres',price:11990,asset:'kettlebell'},
{id:'luvas',name:'Luvas de treino',category:'Acessórios',price:3990,asset:'glove'},
{id:'straps',name:'Straps para levantamento',category:'Acessórios',price:3490,asset:'straps'},
{id:'tapete',name:'Tapete de exercícios',category:'Treino em casa',price:7990,asset:'mat'},
{id:'corda',name:'Corda de pular',category:'Cardio',price:2990,asset:'rope'},
{id:'rolo',name:'Rolo de liberação miofascial',category:'Mobilidade',price:5990,asset:'roller'},
{id:'caneleiras',name:'Caneleiras de peso',category:'Acessórios',price:8990,asset:'ankle'}
];
export const collections = [
{title:'Mais vendidas',subtitle:'Os favoritos de quem leva o treino a sério.',ids:['halter-sextavado','garrafa-termica','camiseta-performance','kit-mini-bands']},
{title:'Essenciais para musculação',subtitle:'Tudo para evoluir a cada repetição.',ids:['kettlebell','luvas','straps','halter-sextavado']},
{title:'Treino em casa',subtitle:'O seu espaço. O seu ritmo. A sua evolução.',ids:['tapete','corda','rolo','caneleiras']}
];
export const money = cents => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
export const byId = id => products.find(p=>p.id===id);
export const photoPaths = ['assets/halter-1.svg','assets/halter-2.svg','assets/halter-3.svg','assets/halter-4.svg'];
// Ilustrações locais de produto; substituir por fotos licenciadas no catálogo real.
export const photosReady = true; // Galeria vetorial demonstrativa
