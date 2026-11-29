export const categories = [
['Musculação','dumbbell'],['Moda fitness','shirt'],['Corrida','shoe'],['Acessórios','glove'],['Treino em casa','bands'],['Hidratação','bottle']
];
export const products = [
{id:'halter-sextavado',name:'Halter sextavado',category:'Musculação',price:8990,asset:'dumbbell',badge:'Destaque',weights:['2 kg','5 kg','8 kg','10 kg']},
{id:'garrafa-termica',name:'Garrafa térmica sport',category:'Hidratação',price:6990,asset:'bottle',badge:'Destaque'},
{id:'camiseta-performance',name:'Camiseta performance',category:'Moda fitness',price:7990,asset:'shirt',badge:'Destaque'},
{id:'kit-mini-bands',name:'Kit mini bands',category:'Treino em casa',price:4990,asset:'bands',badge:'Destaque'},
{id:'kettlebell',name:'Kettlebell emborrachado',category:'Pesos livres',price:11990,asset:'kettlebell'},
{id:'luvas',name:'Luvas de treino',category:'Acessórios',price:3990,asset:'glove'},
{id:'straps',name:'Straps para levantamento',category:'Acessórios',price:3490,asset:'straps'},
{id:'tapete',name:'Tapete de exercícios',category:'Treino em casa',price:7990,asset:'mat'},
{id:'corda',name:'Corda de pular',category:'Cardio',price:2990,asset:'rope'},
{id:'rolo',name:'Rolo de liberação miofascial',category:'Mobilidade',price:5990,asset:null},
{id:'caneleiras',name:'Caneleiras de peso',category:'Acessórios',price:8990,asset:null}
];
export const collections = [
{title:'Mais vendidas',subtitle:'Os favoritos de quem leva o treino a sério.',ids:['halter-sextavado','garrafa-termica','camiseta-performance','kit-mini-bands']},
{title:'Essenciais para musculação',subtitle:'Tudo para evoluir a cada repetição.',ids:['kettlebell','luvas','straps','halter-sextavado']},
{title:'Treino em casa',subtitle:'O seu espaço. O seu ritmo. A sua evolução.',ids:['tapete','corda','rolo','caneleiras']}
];
export const money = cents => new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
export const byId = id => products.find(p=>p.id===id);
export const photoPaths = ['assets/halter-1.png','assets/halter-2.png','assets/halter-3.png','assets/halter-4.png'];
// As fotografias ainda não foram exportadas do Figma. Marcar true apenas após adicionar os arquivos.
export const photosReady = false;
