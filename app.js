(async()=>{
// mise à jour : ne pas recharger pendant la saisie du mot de passe
const saisieVerrou=()=>document.body.classList.contains('ferme')&&(!Coffre.existe()||[...document.querySelectorAll('#verrou input[type=password]')].some(i=>i.value));
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!reloaded&&!document.querySelector('.sheet.on')&&!saisieVerrou()){reloaded=true;location.reload()}});
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}));}
const BASE=[
// id, nom, kcal, prot, gluc, lip (pour 100 g), [poids d'une unité, nom unité]
['poulet','Blanc de poulet ou de dinde',110,23,0,1.5],
['boeuf5','Bœuf haché / steak haché 5 %',125,21,0,5,100,'steak'],
['cabillaud','Cabillaud',80,18,0,0.7],
['saumon','Saumon',200,20,0,13],
['thon','Thon au naturel, égoutté',115,25,0,1,100,'boîte'],
['jambon','Jambon blanc',110,20,1,3,40,'tranche'],
['roti','Rôti de dinde ou de porc',140,24,0,4.5],
['oeuf','Œuf entier',140,12.5,0.5,10,60,'œuf'],
['blancoeuf','Blancs d’œufs',50,11,0.7,0.2],
['skyr','Skyr nature',60,10,4,0.2],
['fblanc','Fromage blanc 0 %',47,7.5,4,0.2],
['ygrec','Yaourt grec',130,6,4,10],
['lait','Lait demi-écrémé',46,3.3,4.8,1.6],
['whey','Whey protéine',380,75,8,6,30,'dose'],
['avoine','Flocons d’avoine',370,13,60,7],
['riz','Riz basmati (cru)',350,8,78,1],
['pates','Pâtes complètes (crues)',350,13,65,2.5],
['quinoa','Quinoa (cru)',370,14,64,6],
['lentilles','Lentilles (crues)',340,24,50,1.5],
['boulgour','Boulgour (cru)',350,12,70,1.5],
['hrouges','Haricots rouges (égouttés)',110,8,15,0.5],
['pdt','Pommes de terre',80,2,17,0.1],
['patate','Patate douce',85,1.5,20,0.1],
['pain','Pain complet',250,9,42,3.5,35,'tranche'],
['wrap','Wrap complet',300,9,48,7,60,'wrap'],
['legumes','Légumes (moyenne)',30,2,4,0.3],
['brocoli','Brocoli',34,2.8,4,0.4],
['courgette','Courgette',17,1.2,2.5,0.3],
['hverts','Haricots verts',30,1.8,4,0.2],
['tomconc','Tomates concassées',25,1.2,4,0.2],
['banane','Banane',90,1,20,0.3,120,'banane'],
['pomme','Pomme',52,0.3,12,0.2,150,'pomme'],
['frouges','Fruits rouges',45,1,8,0.3],
['amandes','Amandes',600,21,8,50,10,'poignée'],
['huile','Huile d’olive',900,0,0,100,10,'c. à soupe'],
['choco','Chocolat noir 85 %',590,11,15,50,10,'carré'],
['olives','Olives',145,1,4,15],
['emmental','Emmental râpé',380,28,0,29],
['vin','Vin (verre de 125 ml)',85,0.1,2.6,0,125,'verre'],
['biere','Bière blonde 5 %',43,0.4,3.5,0,500,'pinte'],
['pizza','Pizza (moyenne)',260,11,30,10],
// Viandes
['cuissepoulet','Cuisse de poulet sans peau',130,19,0,6],
['poulet_cuit','Blanc de poulet cuit',150,31,0,2.5],
['escdinde','Escalope de dinde',105,23,0,1.5],
['boeuf15','Bœuf haché 15 %',215,18,0,15,100,'steak'],
['steak','Steak de bœuf (rumsteck)',130,22,0,4.5],
['entrecote','Entrecôte',190,20,0,12],
['veau','Escalope de veau',110,22,0,2],
['porc_filet','Filet mignon de porc',120,22,0,3.5],
['cotporc','Côte de porc',190,20,0,12],
['agneau','Gigot d’agneau',200,20,0,13],
['lardons','Lardons',270,15,0,23],
['bacon','Bacon',140,20,1,6.5,15,'tranche'],
['jambon_cru','Jambon cru',240,28,0,14,15,'tranche'],
['blancpoulet_tr','Blanc de poulet en tranches',105,22,1,1.5,30,'tranche'],
['chorizo','Chorizo',450,24,2,38],
['saucisse','Saucisse de Toulouse',280,15,1,24,100,'saucisse'],
['merguez','Merguez',290,15,1,25,50,'merguez'],
['knacki','Saucisse de Strasbourg',270,12,2,24,35,'saucisse'],
['nuggets','Nuggets de poulet',260,15,18,14,20,'nugget'],
// Poissons et fruits de mer
['crevettes','Crevettes cuites décortiquées',95,21,0,1],
['colin','Colin / lieu',80,18,0,0.8],
['merlu','Merlu',85,18,0,1.2],
['truite','Truite',145,20,0,7],
['sardines','Sardines à l’huile, égouttées',210,24,0,13,90,'boîte'],
['maquereau','Maquereau',200,19,0,14],
['saumonfume','Saumon fumé',180,22,0,10,20,'tranche'],
['surimi','Surimi',100,8,14,1.2,17,'bâtonnet'],
['moules','Moules cuites (sans coquille)',120,20,4,3],
['thonhuile','Thon à l’huile, égoutté',190,26,0,9],
['calamars','Calamars',80,16,1,1],
// Œufs et produits laitiers
['oeufdur','Œuf dur',145,12.5,0.7,10,55,'œuf'],
['yaourt','Yaourt nature',60,4,5,3,125,'pot'],
['yaourt0','Yaourt nature 0 %',40,4.5,5.5,0.1,125,'pot'],
['skyrfruits','Skyr aux fruits',80,8.5,10,0.2,150,'pot'],
['fblanc3','Fromage blanc 3 %',75,7,4,3.2],
['petitsuisse','Petit-suisse',100,8,4,6,60,'pot'],
['cottage','Cottage cheese',100,11,3,4.5],
['laitecreme','Lait écrémé',34,3.4,4.8,0.1],
['laitentier','Lait entier',64,3.2,4.8,3.6],
['laitavoine','Boisson à l’avoine',45,0.5,7,1.5],
['laitsoja','Boisson au soja',40,3.5,2,2],
['creme15','Crème fraîche légère 15 %',160,3,4,15,15,'c. à soupe'],
['creme30','Crème fraîche 30 %',300,2.5,3,30,15,'c. à soupe'],
['beurre','Beurre',740,0.7,0.6,82,10,'noisette'],
['comte','Comté',410,28,0,34,30,'portion'],
['mozza','Mozzarella',250,18,1,19,125,'boule'],
['mozzalight','Mozzarella light',165,20,1,9,125,'boule'],
['feta','Feta',265,15,1,22],
['chevre','Fromage de chèvre',330,20,1,27],
['camembert','Camembert',290,20,0.5,23,30,'portion'],
['parmesan','Parmesan',400,33,0,29],
['raclette','Fromage à raclette',350,23,0,28,30,'tranche'],
['vachequirit','Fromage fondu (portion)',240,10,6,19,17,'portion'],
// Protéines végétales
['tofu','Tofu nature',120,13,2,7],
['poischiches','Pois chiches (égouttés)',120,7,16,2],
['lentilles_cuites','Lentilles cuites',115,9,16,0.5],
['edamame','Edamame',120,11,8,5],
['seitan','Seitan',140,25,5,2],
// Féculents et céréales
['riz_cuit','Riz blanc cuit',130,2.7,28,0.3],
['rizcomplet','Riz complet (cru)',350,8,73,2.5],
['pates_bl','Pâtes blanches (crues)',355,12,72,1.5],
['pates_cuites','Pâtes cuites',150,5,30,0.8],
['semoule','Semoule (crue)',355,12,72,1.5],
['gnocchis','Gnocchis',150,4,32,0.4],
['ptdtfrites','Frites (cuites au four)',200,3,30,7],
['frites','Frites (friteuse)',300,3.5,37,15],
['puree','Purée de pommes de terre',90,2,14,3],
['pain_blanc','Baguette',270,9,55,1.2,250,'baguette'],
['painmie','Pain de mie complet',250,9,43,4,27,'tranche'],
['biscottes','Biscottes',400,11,74,6,10,'biscotte'],
['galettesriz','Galettes de riz soufflé',385,8,82,3,8,'galette'],
['pitta','Pain pita',270,9,55,1.2,60,'pain'],
['tortilla','Tortilla de blé',310,8,52,7,40,'tortilla'],
['muesli','Muesli sans sucre ajouté',360,10,62,6],
['granola','Granola',450,9,64,17],
['cornflakes','Corn flakes',380,7,84,0.9],
['farine','Farine de blé',345,10,72,1],
['mais','Maïs en boîte',100,3,17,1.5],
['pdouce_cuite','Patate douce cuite',90,1.6,21,0.1],
// Légumes
['carotte','Carotte',36,0.8,7,0.3],
['tomate','Tomate',18,0.9,3,0.2,120,'tomate'],
['concombre','Concombre',13,0.6,2,0.1],
['salade','Salade verte',15,1.3,1.5,0.2],
['epinards','Épinards',25,2.8,1.5,0.4],
['poivron','Poivron',28,1,5,0.3,150,'poivron'],
['oignon','Oignon',40,1.2,8,0.1,100,'oignon'],
['champignons','Champignons de Paris',22,3,1,0.3],
['chou_fleur','Chou-fleur',25,2,3,0.3],
['aubergine','Aubergine',20,1,3,0.2],
['poireau','Poireau',28,1.5,4,0.3],
['petitspois','Petits pois',80,5.5,11,0.5],
['avocat','Avocat',165,2,2,15,150,'demi-avocat'],
['soupe','Soupe de légumes maison',35,1,5,1,250,'bol'],
['ratatouille','Ratatouille',60,1.3,6,3.5],
['legumes_poelee','Poêlée de légumes surgelés',50,2,6,1.5],
// Fruits
['orange','Orange',47,1,9,0.1,150,'orange'],
['clementine','Clémentine',47,0.8,10,0.2,60,'clémentine'],
['kiwi','Kiwi',60,1,11,0.6,80,'kiwi'],
['poire','Poire',55,0.4,12,0.1,160,'poire'],
['raisin','Raisin',70,0.7,16,0.2],
['fraises','Fraises',33,0.7,6,0.3],
['ananas','Ananas',52,0.5,11,0.1],
['mangue','Mangue',62,0.8,14,0.4],
['peche','Pêche',40,1,8,0.2,150,'pêche'],
['myrtilles','Myrtilles',57,0.7,12,0.3],
['compote','Compote sans sucre ajouté',55,0.3,12,0.1,100,'gourde'],
['dattes','Dattes',280,2.5,65,0.4,8,'datte'],
['raisins_secs','Raisins secs',300,3,70,0.5],
['jus_orange','Jus d’orange',45,0.7,9,0.2,200,'verre'],
// Oléagineux et matières grasses
['noix','Noix',680,15,7,65,15,'poignée'],
['cajou','Noix de cajou',600,18,27,46,15,'poignée'],
['noisettes','Noisettes',650,15,6,62,15,'poignée'],
['cacahuetes','Cacahuètes',600,26,12,50,15,'poignée'],
['beurrecacahuete','Beurre de cacahuète',620,25,15,50,15,'c. à soupe'],
['graineschia','Graines de chia',490,17,8,31,10,'c. à soupe'],
['huile_colza','Huile de colza',900,0,0,100,10,'c. à soupe'],
['mayo','Mayonnaise',700,1,2,77,15,'c. à soupe'],
['vinaigrette','Vinaigrette maison',450,0,3,48,15,'c. à soupe'],
// Sauces et épicerie
['ketchup','Ketchup',110,1.5,25,0.2,15,'c. à soupe'],
['moutarde','Moutarde',150,7,4,11,10,'c. à café'],
['sauce_soja','Sauce soja',60,8,6,0,15,'c. à soupe'],
['pesto','Pesto',450,5,5,45,15,'c. à soupe'],
['sauce_tomate','Sauce tomate cuisinée',55,1.5,8,1.5],
['miel','Miel',320,0.4,80,0,10,'c. à café'],
['confiture','Confiture',250,0.4,60,0.1,15,'c. à soupe'],
['sucre','Sucre',400,0,100,0,5,'morceau'],
['nutella','Pâte à tartiner chocolat',540,6,57,31,15,'c. à soupe'],
// Snacks et plats
['chocolat_lait','Chocolat au lait',540,7,56,31,10,'carré'],
['barre_prot','Barre protéinée',360,30,35,10,60,'barre'],
['biscuit','Biscuits sablés',480,6,68,20,8,'biscuit'],
['croissant','Croissant',420,8,45,22,60,'croissant'],
['painchoco','Pain au chocolat',420,8,46,22,70,'pain au chocolat'],
['chips','Chips',540,6,50,34,30,'petit paquet'],
['popcorn','Pop-corn salé',480,9,58,22],
['glace','Glace (crème glacée)',210,3.5,25,11,60,'boule'],
['burger','Burger (fast-food classique)',250,13,25,11,220,'burger'],
['kebab','Kebab (sandwich)',230,12,23,10,350,'kebab'],
['sushi','Sushi / maki (moyenne)',150,6,28,1.5,25,'pièce'],
['quiche','Quiche lorraine',270,9,18,18,150,'part'],
['lasagnes','Lasagnes',150,8,13,7,300,'part'],
['croquemonsieur','Croque-monsieur',260,13,23,13,150,'croque'],
['sandwich','Sandwich jambon-beurre',260,12,32,9,250,'sandwich'],
['hummus','Houmous',300,7,14,24],
// Boissons
['coca','Soda sucré (cola)',42,0,10.6,0,330,'canette'],
['coca0','Soda zéro',0.5,0,0,0,330,'canette'],
['cafe','Café noir',2,0.1,0,0,100,'tasse'],
['cappuccino','Cappuccino (lait demi-écrémé)',40,2.5,4,1.5,200,'tasse'],
['champagne','Champagne',80,0.2,1.5,0,100,'coupe'],
['spiritueux','Spiritueux 40 % (whisky, rhum…)',230,0,0,0,40,'verre'],
['biere_ipa','Bière IPA 6–7 %',55,0.5,4,0,330,'bouteille']
].map(([id,n,k,p,c,f,u,un])=>({id:'b_'+id,n,k,p,c,f,u:u||0,un:un||'',base:1}));

const SHOP=[
['Viandes et poissons',[['Filets de poulet : 1 kg (4 déjeuners et le wrap)','escalopes de dinde, ou filet mignon de porc'],['Bœuf haché 5 % : 500 g (chili des mardi et jeudi, plus 1 portion à congeler)','dinde hachée, ou haché de veau'],['Steaks hachés 5 % : 2 de 100 g (dîner du jeudi)','2 escalopes de dinde, ou 2 pavés de saumon'],['Rôti de dinde : 1 de 500 à 600 g (déjeuner du dimanche, le reste en sandwich)','filet mignon de porc, ou rôti de porc dans le filet'],['Saumon : 1 pavé de 150 g','truite, ou maquereau'],['Cabillaud : 1 pavé d’environ 220 g (frais ou surgelé)','colin ou lieu, ou merlu'],['Thon au naturel : 2 boîtes de 140 g','sardines à l’huile égouttées, ou maquereau au naturel'],['Jambon blanc : 2 paquets de 4 tranches','blanc de poulet ou de dinde en tranches']]],
['Frais',[['Œufs : 24 (2 boîtes de 12)'],['Blancs d’œufs : 1 brique de 500 g','œufs entiers en plus, ou 200 g de skyr'],['Skyr nature : 2 kg (4 pots de 500 g)','fromage blanc 0 %, ou yaourt grec 0 %'],['Yaourt grec nature : 1 pot (sauce du wrap)','skyr nature, ou fromage blanc'],['Lait demi-écrémé : 1 L','lait écrémé, ou boisson au soja']]],
['Féculents',[['Flocons d’avoine : 1 paquet de 500 g','muesli sans sucre ajouté'],['Riz basmati : 1 paquet de 500 g','riz complet, ou boulgour'],['Quinoa : 1 paquet de 250 à 500 g','boulgour, ou semoule complète'],['Pâtes complètes : 1 paquet de 500 g','pâtes classiques, ou pâtes de lentilles'],['Pommes de terre : 1 filet de 1 kg','patates douces, ou riz'],['Patates douces : 2','pommes de terre, ou courge butternut'],['Pain complet tranché : 1','pain de seigle, ou pain aux céréales'],['Wraps complets : 1 paquet','pains pita complets, ou galettes de sarrasin']]],
['Fruits et légumes',[['Courgettes : 4','aubergines, ou champignons'],['Poivrons : 3','tomates, ou carottes'],['Oignons : 4'],['Ail : 1 tête'],['Brocolis : 2','chou-fleur, ou haricots verts'],['Carottes : 1 kg (soupe et crudités)','potiron, ou panais'],['Poireaux : 2 (soupe)','oignons, ou céleri'],['Tomates : 4'],['Salade : 1','mâche, ou roquette'],['Haricots verts surgelés : 1 sachet','brocolis surgelés, ou épinards'],['Fruits rouges surgelés : 1 sachet de 500 g','1 pomme ou 1 poire coupée, ou myrtilles'],['Bananes : 6','pommes, ou poires'],['Pommes : 5','poires, ou clémentines'],['Citrons : 2']]],
['Épicerie (à vérifier dans tes placards)',[['Haricots rouges : 1 boîte de 400 g','pois chiches, ou lentilles cuites'],['Tomates concassées : 2 boîtes de 400 g'],['Huile d’olive : 1 bouteille'],['Amandes nature : 1 sachet de 100 à 125 g','noix, ou noisettes'],['Olives : 1 petit bocal','câpres, ou tomates séchées'],['Chocolat noir 85 % : 1 tablette','chocolat noir 70 % (1 carré de moins)'],['Bouillon de légumes en cube : 1 boîte (soupe)'],['Épices : paprika fumé, cumin, piment, basilic séché, sel, poivre'],['Balance de cuisine, si tu n’en as pas']]]
].map(([r,its],ri)=>[r,its.map(([n,alt],i)=>({id:'w1_'+ri+'_'+i,n,alt}))]);
const MEALS=[['pdj','Petit-déjeuner'],['dej','Déjeuner'],['col','Collation'],['din','Dîner']];
const DEFGOAL={k:2150,p:170,c:210,f:70,w:4,st:9000};const GOURDE=75;
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r0=n=>Math.round(n||0), r1=n=>Math.round((n||0)*10)/10;
const nf=n=>r0(n).toLocaleString('fr-FR'), nf1=n=>r1(n).toLocaleString('fr-FR');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

/* ---------- stockage : sur cet appareil uniquement, chiffré (voir coffre.js) ---------- */
// rien de ce qui suit ne s'exécute avant le déverrouillage
const {data:S,neuf}=await Coffre.ouvrir();   // clé -> objet
const cache=()=>Coffre.enregistrer(()=>S,()=>toast('Enregistrement impossible : fais une sauvegarde'));
function put(k,v){S[k]=v;cache();render()}
function del(k){delete S[k];cache();render()}
const get=k=>S[k];
try{navigator.storage?.persist?.()}catch(e){}
function setSync(){const b=get('_lastBackup');$('sync').textContent='Données chiffrées sur cet iPhone.'+(b?' Dernière sauvegarde : '+new Date(b).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})+'.':' Pense à faire une sauvegarde de temps en temps.')}

/* ---------- données ---------- */
const goals=()=>({...DEFGOAL,...(get('cfg')||{})});
function foods(){
  const m={};BASE.forEach(f=>m[f.id]=f);
  for(const k in S)if(k.startsWith('f_')){const v=S[k];if(v.hidden){delete m[v.id];continue}m[v.id]={...(m[v.id]||{}),...v}}
  return Object.values(m).sort((a,b)=>a.n.localeCompare(b.n,'fr'));
}
let CQ=[];
fetch('ciqual.json').then(r=>r.json()).then(a=>{CQ=a.map(([code,n,k,p,c,f])=>({id:'q_'+code,n,k,p,c,f,u:0,un:'',cq:1,}));render()}).catch(()=>{});
/* ---------- recherche : tous les mots tapés, dans n'importe quel ordre, sans accents, au singulier comme au pluriel ---------- */
const VIDES=new Set(['de','du','des','d','la','le','les','l','a','au','aux','et','en','un','une']);
const mots=s=>norm(String(s||'')).replace(/œ/g,'oe').replace(/æ/g,'ae').split(/[^a-z0-9]+/).filter(Boolean);
const rac=w=>w.length<4?w:w.replace(/[sx]$/,'').replace(/e+$/,''); // fumés, fumée, fumées -> fum
const MOTS=new Map();const motsDe=n=>{let m=MOTS.get(n);if(!m){const w=mots(n);m={w,r:w.map(rac)};MOTS.set(n,m)}return m};
// une lettre de trop, manquante, différente, ou deux inversées
function proche(a,b){if(Math.abs(a.length-b.length)>1||a===b)return a===b;let i=0;while(i<a.length&&a[i]===b[i])i++;
  const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))}
function note(qs,n,flou){const{w,r}=motsDe(n);let t=0;
  for(const q of qs){const k=rac(q);let b=0;
    for(let i=0;i<w.length;i++){const v=r[i]===k?6:w[i].startsWith(q)?3:q.length>2&&w[i].includes(q)?1:flou&&q.length>4&&(proche(q,w[i])||proche(k,r[i]))?1:0;if(v)b=Math.max(b,v+(i?0:1))}
    if(!b)return 0;t+=b}
  return t}
function trier(liste,q){const tous=mots(q),qs=tous.filter(w=>!VIDES.has(w));if(!qs.length)qs.push(...tous);if(!qs.length)return liste;
  const f=flou=>liste.map(x=>[note(qs,x.n,flou),x]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||a[1].n.length-b[1].n.length).map(x=>x[1]);
  const r=f(false);return r.length?r:f(true)}
const cqSearch=(q,have)=>mots(q).join('').length<2?[]:trier(CQ.filter(f=>!have.has(f.id)),q);

/* ---------- produits du commerce : recherche par nom dans Open Food Facts ---------- */
const OFF_URL=(q,page)=>'https://search.openfoodfacts.org/search?'+new URLSearchParams({q,langs:'fr,en',boost_phrase:'true',page_size:40,page,fields:'code,product_name,product_name_fr,brands,nutriments,serving_quantity'});
const OFFQ=new Map(),OFFP=new Map();let offT=0,offCtl=null;
const offQ=q=>q.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(' '); // retire aussi la syntaxe spéciale du moteur
function offItem(p){const code=String(p.code||''),n=p.nutriments||{};if(!/^\d{4,24}$/.test(code))return null;
  const num=v=>v==null||v===''||!isFinite(v)?null:+v;
  const kc=num(n['energy-kcal_100g'])??(num(n.energy_100g)!=null?n.energy_100g/4.184:null),pr=num(n.proteins_100g),c=num(n.carbohydrates_100g),f=num(n.fat_100g);
  if(kc==null||pr==null||c==null||f==null||kc<0||kc>950||[pr,c,f].some(v=>v<0||v>100))return null; // fiche incomplète ou absurde
  const th=4*pr+4*c+9*f;if(kc<th*.5-10||th>10&&kc>th*2+80)return null; // calories incohérentes avec les macros (souvent des kJ saisis en kcal)
  const nom=String(p.product_name_fr||p.product_name||'').trim();if(!/\p{L}{2}/u.test(nom))return null;
  let m=String(Array.isArray(p.brands)?p.brands[0]||'':p.brands||'').split(',')[0].replace(/^[a-z]{2}:/,'').replace(/-/g,' ').trim();
  if(mots(nom).join('').includes(mots(m).join('')))m='';else m=m[0].toUpperCase()+m.slice(1); // « xx:marque-repere » -> « Marque repere »
  const sq=parseFloat(p.serving_quantity)||0;
  return{id:'off_'+code,n:[nom,m].filter(Boolean).join(' · '),k:r1(kc),p:r1(pr),c:r1(c),f:r1(f),u:sq>0?r1(sq):0,un:sq>0?'portion':'',ean:code,off:1}}
async function offCharger(q,maj){const e=OFFQ.get(q);e.st='charge';maj();
  offCtl?.abort();const ctl=offCtl=new AbortController(),stop=setTimeout(()=>ctl.abort('lent'),12000);
  const lire=async()=>{const r=await fetch(OFF_URL(q+(e.debut?'*':''),e.page+1),{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw new Error(r.status);
    const d=await r.json();if(!Array.isArray(d.hits))throw new Error('réponse');return d};
  try{let d=await lire();
    if(!e.page&&d.hits.length<10&&/[^ ]{3}$/.test(q)){e.debut=1;const l=await lire();if(l.hits.length>d.hits.length)d={...l,hits:[...d.hits,...l.hits]};else e.debut=0} // dernier mot pas fini : « saum » -> « saum* »
    const cle=x=>mots(x.n).join(' ')+x.k,vus=new Set(e.items.map(cle));
    for(const h of d.hits){const x=offItem(h);if(x&&!vus.has(cle(x))){vus.add(cle(x));e.items.push(x);OFFP.set(x.id,x)}}
    e.page++;e.fin=e.page>=(d.page_count||0);e.st='ok';
  }catch(x){e.st=ctl.signal.aborted&&ctl.signal.reason!=='lent'?'attente':'erreur'}
  clearTimeout(stop);maj()}
// lance la recherche une fois la frappe terminée ; une recherche déjà faite ressort aussitôt
function offCherche(txt,maj){clearTimeout(offT);const q=offQ(txt);if(q.replace(/ /g,'').length<3)return null;
  let e=OFFQ.get(q);if(!e)OFFQ.set(q,e={q,items:[],page:0,fin:false,st:'attente'});
  if(e.st==='attente')offT=setTimeout(()=>offCharger(q,maj),700);
  return e}
const offPied=e=>e.st==='erreur'?'<p class="empty">Open Food Facts ne répond pas. Vérifie ta connexion, puis réessaie.</p><button class="add" type="button" data-offplus>Réessayer</button>'
  :e.st!=='ok'?'<p class="empty" role="status">Recherche des produits…</p>'
  :(e.items.length?'':'<p class="empty">Aucun produit avec des valeurs complètes'+(e.fin?'.':' pour l’instant.')+'</p>')+(e.fin?'':'<button class="add" type="button" data-offplus>Plus de produits</button>');
const titre=t=>`<h3 class="gr">${t}</h3>`;
const CQMAX=6; // les produits du commerce restent visibles sans trop défiler

const findFood=id=>foods().find(f=>f.id===id)||CQ.find(f=>f.id===id)||OFFP.get(id);
const BASE_REC=[
{id:'r_plan_box',n:'Box poulet, riz et légumes rôtis',por:5,items:[['poulet',1000],['riz',350],['courgette',400],['poivron',300],['oignon',200],['brocoli',400],['huile',40]],how:'Four à 200 °C. Marine le poulet (huile, paprika fumé, ail, citron, sel, poivre). Légumes coupés sur une plaque 35 min, poulet 20 à 25 min. Cuis le riz. Répartis en 5 boîtes, congèle celles de jeudi et vendredi.'},
{id:'r_plan_chili',n:'Chili con carne',por:4,items:[['boeuf5',500],['hrouges',240],['tomconc',800],['oignon',150],['poivron',150],['riz',280],['huile',10]],how:'Fais revenir oignon et poivron dans l’huile, ajoute le bœuf. Ajoute haricots rouges égouttés, tomates, cumin, paprika, piment. 30 min à feu doux. Sers avec le riz.'},
{id:'r_plan_bol',n:'Bol skyr, avoine et fruits rouges',por:1,items:[['skyr',250],['avoine',50],['frouges',100],['amandes',10]],how:'Mélange le skyr et l’avoine, ajoute les fruits rouges (décongelés la veille au frigo) et les amandes.'},
{id:'r_plan_omelette',n:'Omelette, pommes de terre et salade',por:1,items:[['oeuf',180],['blancoeuf',100],['pdt',300],['salade',80],['huile',10]],how:'Pommes de terre en cubes, 20 min à la vapeur ou à l’eau puis dorées à la poêle. Bats 3 œufs et les blancs, cuis à feu moyen. Salade à côté.'},
{id:'r_plan_saumon',n:'Saumon au four, quinoa et haricots verts',por:1,items:[['saumon',150],['quinoa',70],['hverts',250],['huile',5]],how:'Saumon 15 min à 200 °C avec citron et aneth. Quinoa 12 min dans l’eau bouillante. Haricots verts vapeur 10 min.'},
{id:'r_plan_pates',n:'Pâtes complètes au thon, tomate et olives',por:1,items:[['pates',80],['thon',140],['tomconc',150],['olives',20],['huile',5]],how:'Cuis les pâtes. Réchauffe tomates, thon, olives et basilic 5 min. Mélange.'},
{id:'r_plan_steak',n:'Steak haché, patate douce et brocoli',por:1,items:[['boeuf5',180],['patate',280],['brocoli',250],['huile',5]],how:'Patate douce en frites, 30 min au four à 200 °C. Brocoli vapeur 8 min. Steak 3 min par face.'},
{id:'r_plan_cabillaud',n:'Cabillaud en papillote, riz et courgettes',por:1,items:[['cabillaud',220],['riz',70],['courgette',250],['huile',10]],how:'Cabillaud et rondelles de courgette dans du papier cuisson avec citron, huile, sel, poivre. 20 min à 200 °C. Riz à côté.'},
{id:'r_plan_wrap',n:'Wraps poulet, crudités et sauce yaourt',por:1,items:[['wrap',120],['poulet',150],['ygrec',50],['tomate',100],['salade',30]],how:'Poulet du batch en lamelles. Sauce : yaourt grec, citron, ail, herbes. Garnis 2 wraps avec poulet, crudités et sauce.'},
{id:'r_plan_oats',n:'Overnight oats protéinés',por:1,items:[['avoine',60],['lait',200],['whey',30],['frouges',80]],how:'Le soir, mélange avoine, lait et whey (ou 150 g de skyr) dans un bocal. Ajoute les fruits rouges. Au frigo pour la nuit.'},
{id:'r_plan_pancakes',n:'Pancakes avoine, œufs et banane',por:1,items:[['avoine',60],['oeuf',120],['banane',120],['skyr',150]],how:'Mixe avoine, 2 œufs et banane. Petits pancakes à la poêle antiadhésive, 2 min par face. Sers avec le skyr.'},
{id:'r_plan_roti',n:'Rôti de dinde, pommes de terre et légumes',por:4,items:[['roti',600],['pdt',1000],['legumes',800],['huile',20]],how:'Rôti 50 à 60 min à 180 °C, pommes de terre et légumes autour avec l’huile. Le reste fait des sandwichs.'},
{id:'r_plan_soupe',n:'Soupe de légumes maison',por:4,items:[['poireau',400],['carotte',400],['pdt',300],['oignon',100],['huile',10]],how:'Fais suer oignon et poireau, ajoute carottes et pommes de terre, couvre d’eau avec 1 cube de bouillon. 25 min puis mixe. Accompagne de pain complet et jambon ou œufs.'},
{id:'r_idee_curry',n:'Curry de poulet aux lentilles',por:5,items:[['poulet',750],['lentilles',200],['tomconc',400],['creme15',100],['oignon',150],['epinards',300],['riz',300]],how:'Fais revenir oignon et poulet en dés avec 2 c. à soupe de curry. Ajoute lentilles, tomates et 500 ml d’eau, 25 min. Ajoute épinards et crème en fin de cuisson. Riz à côté.'},
{id:'r_idee_boulettes',n:'Boulettes de dinde, sauce tomate et boulgour',por:4,items:[['escdinde',600],['oeuf',60],['tomconc',800],['boulgour',280],['courgette',400],['huile',10]],how:'Mixe la dinde avec l’œuf, ail, persil, sel. Forme des boulettes, dore-les, puis mijote 20 min dans la tomate avec les courgettes. Boulgour 12 min.'},
{id:'r_idee_porc',n:'Filet mignon à la moutarde, haricots verts et pommes de terre',por:4,items:[['porc_filet',700],['moutarde',40],['creme15',100],['hverts',800],['pdt',1000]],how:'Filet mignon badigeonné de moutarde, 30 min à 190 °C. Sauce : jus de cuisson et crème. Pommes de terre et haricots verts vapeur.'},
{id:'r_plan_col1',n:'Collation skyr et banane',por:1,items:[['skyr',150],['banane',120]],how:'Un pot de skyr et une banane, à 16 h ou après la séance.'},
{id:'r_plan_col2',n:'Collation œufs durs, jambon et pomme',por:1,items:[['oeufdur',110],['jambon',80],['pomme',150]],how:'2 œufs durs du batch, 2 tranches de jambon et une pomme.'},
{id:'r_idee_crevettes',n:'Poêlée crevettes, riz et légumes',por:2,items:[['crevettes',300],['riz',140],['legumes_poelee',500],['sauce_soja',30],['huile',10]],how:'Saute les légumes 8 min, ajoute crevettes et sauce soja 3 min, puis le riz cuit. Option : gingembre et ail.'},
{id:'r_menu_burrito',n:'Bol mexicain poulet, riz et haricots rouges',por:4,items:[['poulet',600],['riz',340],['hrouges',240],['mais',200],['tomate',300],['ygrec',120],['huile',20]],how:'Poulet en dés, paprika fumé, cumin et huile, 8 min à la poêle. Cuis le riz. Rince haricots et maïs. Répartis en 4 boîtes avec la tomate, et la sauce au yaourt à part. Congèle sans tomate ni sauce.'},
{id:'r_menu_poischiches',n:'Curry de pois chiches, œufs et épinards',por:4,items:[['poischiches',480],['epinards',400],['tomconc',400],['creme15',100],['oignon',150],['riz',320],['oeuf',480]],how:'Fais revenir l’oignon avec 2 c. à soupe de curry. Ajoute pois chiches, tomates et épinards, 15 min, puis la crème. Œufs durs 9 min, 2 par portion. Riz à côté.'},
{id:'r_menu_cuisses',n:'Cuisses de poulet rôties, pommes de terre et carottes',por:4,items:[['cuissepoulet',800],['pdt',1200],['carotte',800],['oignon',100],['huile',30]],how:'Tout sur une grande plaque avec huile, thym, ail, sel et poivre, 45 à 50 min à 200 °C. Retire la peau du poulet dans l’assiette. Poids de viande sans os.'},
{id:'r_menu_parmentier',n:'Hachis parmentier maison',por:4,items:[['boeuf5',500],['pdt',1400],['oignon',150],['carotte',200],['lait',200],['emmental',80]],how:'Pommes de terre à l’eau 20 min, puis purée avec le lait. Bœuf, oignon et carotte râpée 10 min à la poêle. Monte le plat, emmental dessus, 20 min à 200 °C.'},
{id:'r_menu_couscous',n:'Couscous de poulet aux légumes',por:5,items:[['poulet',750],['semoule',400],['poischiches',300],['carotte',400],['courgette',400],['tomconc',400],['huile',25]],how:'Dore le poulet en morceaux, ajoute carottes, tomates, ras el hanout et 500 ml d’eau, 20 min. Ajoute courgettes et pois chiches, 15 min. Semoule gonflée à l’eau bouillante.'},
{id:'r_menu_lentilles',n:'Lentilles, jambon et œuf mollet',por:4,items:[['lentilles',340],['jambon',320],['carotte',300],['oignon',150],['oeuf',240],['moutarde',20],['huile',30]],how:'Lentilles, carottes et oignon 25 min dans l’eau. Égoutte, ajoute le jambon en dés et une sauce moutarde et huile. Un œuf mollet (6 min) par portion.'},
{id:'r_menu_bolo',n:'Pâtes bolognaise maison',por:4,items:[['boeuf5',500],['pates',360],['tomconc',600],['carotte',200],['oignon',150],['emmental',60],['huile',10]],how:'Oignon et carotte râpée 5 min dans l’huile, ajoute le bœuf puis les tomates et l’origan, 25 min à feu doux. Pâtes al dente, emmental dessus.'},
{id:'r_menu_omfromage',n:'Omelette au fromage, pain et salade de tomates',por:1,items:[['oeuf',180],['emmental',30],['pain',105],['tomate',150],['salade',50],['huile',5]],how:'Bats 3 œufs, cuis à feu moyen, ajoute l’emmental et plie. Tomates et salade avec l’huile et du vinaigre. 3 tranches de pain complet.'},
{id:'r_menu_tartines',n:'Tartines de thon au fromage blanc et crudités',por:1,items:[['pain',140],['thon',120],['fblanc',100],['carotte',150],['tomate',100],['huile',5]],how:'Écrase le thon avec le fromage blanc, citron, moutarde et ciboulette. Tartine 4 tranches de pain grillé. Carottes râpées et tomate à côté.'},
{id:'r_menu_rizsaute',n:'Riz sauté au poulet, œuf et petits pois',por:1,items:[['riz',90],['oeuf',60],['petitspois',120],['poulet',120],['carotte',80],['sauce_soja',15],['huile',5]],how:'Riz cuit et refroidi. Saute le poulet en dés 6 min, ajoute carotte et petits pois 5 min, puis le riz, l’œuf battu et la sauce soja.'},
{id:'r_menu_colin',n:'Colin, purée maison et épinards',por:1,items:[['colin',200],['pdt',400],['lait',50],['epinards',250],['creme15',30],['huile',5]],how:'Colin surgelé 12 min au four à 200 °C avec citron et huile. Pommes de terre à l’eau 20 min, écrasées avec le lait. Épinards à la poêle avec la crème.'},
{id:'r_menu_patate',n:'Patate douce rôtie, pois chiches et feta',por:1,items:[['patate',300],['poischiches',150],['feta',50],['salade',50],['huile',5]],how:'Patate douce en cubes et pois chiches, paprika et huile, 30 min à 200 °C. Ajoute la feta et la salade.'},
{id:'r_menu_wrapoeuf',n:'Wraps œufs brouillés et haricots rouges',por:1,items:[['wrap',120],['oeuf',120],['hrouges',100],['mais',50],['tomate',100],['fblanc',50]],how:'Œufs brouillés 3 min, ajoute haricots et maïs rincés. Garnis 2 wraps avec la tomate et le fromage blanc citronné.'},
{id:'r_menu_sardines',n:'Pâtes aux sardines, tomate et citron',por:1,items:[['pates',90],['sardines',90],['tomconc',150],['emmental',15]],how:'Cuis les pâtes. Réchauffe tomates, ail et sardines émiettées 5 min. Mélange avec du citron et l’emmental.'},
{id:'r_menu_dinde',n:'Escalope de dinde, boulgour et ratatouille',por:1,items:[['escdinde',180],['boulgour',80],['ratatouille',250]],how:'Escalope 4 min par face. Boulgour 12 min dans l’eau bouillante. Ratatouille réchauffée à la casserole.'},
{id:'r_menu_fbavoine',n:'Fromage blanc, avoine et banane',por:1,items:[['fblanc',250],['avoine',60],['banane',120],['beurrecacahuete',15]],how:'Mélange fromage blanc et avoine. Ajoute la banane en rondelles et le beurre de cacahuète.'},
{id:'r_menu_porridge',n:'Porridge pomme et cannelle',por:1,items:[['avoine',70],['lait',250],['pomme',150],['fblanc',150]],how:'Avoine et lait 4 min à feu doux. Pomme en dés et cannelle. Fromage blanc dessus ou à côté.'},
{id:'r_menu_brouilles',n:'Œufs brouillés, pain complet et pomme',por:1,items:[['oeuf',120],['pain',70],['fblanc',100],['pomme',150]],how:'2 œufs brouillés 3 min à feu doux, 2 tranches de pain complet grillé, fromage blanc et une pomme.'},
{id:'r_menu_fbcompote',n:'Fromage blanc, compote et amandes',por:1,items:[['fblanc',250],['compote',100],['amandes',15]],how:'Mélange le fromage blanc et la compote, ajoute les amandes.'},
{id:'r_menu_tartine',n:'Tartine beurre de cacahuète et lait',por:1,items:[['pain',35],['beurrecacahuete',15],['lait',250]],how:'1 tranche de pain complet grillé, 1 c. à soupe de beurre de cacahuète, un grand verre de lait.'},
{id:'r_menu_oeufs',n:'2 œufs durs et une pomme',por:1,items:[['oeuf',120],['pomme',150]],how:'Œufs durs 9 min à l’eau bouillante, à préparer d’avance pour 3 ou 4 jours.'},
{id:'r_menu_sandwich',n:'Petit sandwich au jambon',por:1,items:[['pain',70],['jambon',80],['tomate',60]],how:'2 tranches de pain complet, 2 tranches de jambon, tomate et moutarde.'}
].map(r=>({...r,items:r.items.map(([f,g])=>({fid:'b_'+f,g})),base:1}));
function recipes(){const m={};BASE_REC.forEach(r=>m[r.id]=r);
  for(const k in S)if(k.startsWith('r_')){const v=S[k];if(v.hidden){delete m[v.id||k];continue}m[k]={...v,base:m[k]?1:0}}
  return Object.values(m).sort((a,b)=>(b.base?0:1)-(a.base?0:1)||a.n.localeCompare(b.n,'fr'))}
const findRec=id=>recipes().find(r=>r.id===id);
function recTot(r){const fm={};foods().forEach(f=>fm[f.id]=f);const t={k:0,p:0,c:0,f:0,g:0};
  (r.items||[]).forEach(i=>{const f=fm[i.fid]||i.snap;if(!f)return;t.g+=i.g;for(const x of['k','p','c','f'])t[x]+=f[x]*i.g/100});return t}
const day=d=>({entries:[],...(get('d_'+d)||{})});
const sum=es=>es.reduce((t,e)=>({k:t.k+e.k,p:t.p+e.p,c:t.c+e.c,f:t.f+e.f}),{k:0,p:0,c:0,f:0});

/* ---------- pictos ---------- */
const ico=(n,c,cl)=>`<svg class="i${cl?' '+cl:''}" aria-hidden="true"${c?` style="color:${c}"`:''}><use href="#i-${n}"/></svg>`;
const CATS={vol:['Volaille','pilon','var(--or)'],via:['Viande','steak','var(--pk)'],mer:['Poissons et crevettes','crevette','var(--bl)'],oeu:['Œufs et laitages','oeuf','var(--v)'],veg:['Légumes','feuille','var(--gr)']};
const nrm=n=>norm(String(n||'')).replace(/œ/g,'oe').replace(/[’']/g,' ');
const FK=[['verre','var(--bl)',/\b(vins?|bieres?|whisky|rhum|spiritueux|champagne|cidre|soda|cola|jus|eau|boissons?|limonade|sirop|the|cafe|cocktail|vodka|gin)\b/],
 ['pilon','var(--or)',/poulet|dinde|volaille|canard|pintade|chapon|\boie\b/],
 ['steak','var(--pk)',/boeuf|porc|veau|steak|entrecote|jambon|agneau|mouton|saucisse|saucisson|lardon|chorizo|bacon|viande|merguez|lapin|pate de campagne|rillettes|boudin|\bfoie\b/],
 ['crevette','var(--bl)',/saumon|\bthon\b|cabillaud|poisson|crevette|sardine|maquereau|truite|colin|merlu|\blieu\b|moule|huitre|crabe|\bbar\b|dorade|\bsole\b|hareng|anchois|surimi|calamar|poulpe|noix de saint/],
 ['oeuf','var(--v)',/\boeufs?\b|skyr|yaourt|fromage|\blait\b|whey|creme|emmental|mozzarella|parmesan|gruyere|comte|camembert|feta|chevre|petit.suisse|cheddar|raclette/],
 ['avocat','var(--gr)',/huile|beurre|amande|\bnoix\b|noisette|cacahuete|avocat|olive|pistache|cajou|graine|margarine|mayonnaise/],
 ['ble','var(--or)',/avoine|\briz\b|pates?\b|quinoa|lentille|boulgour|pain|wrap|semoule|pomme.? de terre|patate|cereale|farine|haricots? rouges?|pois chiche|biscuit|gateau|pizza|baguette|brioche|croissant|muesli|ble\b/],
 ['pomme','var(--pk)',/banane|pomme|fruit|fraise|framboise|orange|poire|raisin|kiwi|mangue|ananas|peche|abricot|cerise|melon|myrtille|citron|clementine|prune|compote/],
 ['feuille','var(--gr)',/legume|brocoli|courgette|haricot|tomate|salade|carotte|poireau|epinard|poivron|oignon|champignon|chou|aubergine|concombre|betterave|radis|celeri|petits pois|asperge|laitue|endive|courge|potiron|navet|\bail\b|persil/],
 ['soupe','var(--or)',/soupe|veloute|potage|bouillon|sauce|plat|curry|chili/]];
const foodIco=n=>{const s=nrm(n),k=FK.find(x=>x[2].test(s));return k?ico(k[0],k[1]):ico('assiette','var(--mute)')};
const CAT_OF={pilon:'vol',steak:'via',crevette:'mer',oeuf:'oeu'};
function recCat(r,fm){const w={};(r.items||[]).forEach(i=>{const f=fm[i.fid];if(!f)return;const s=nrm(f.n),k=FK.find(x=>x[2].test(s)),c=k&&CAT_OF[k[0]];if(c)w[c]=(w[c]||0)+i.g});
  return Object.keys(w).sort((a,b)=>w[b]-w[a])[0]||'veg'}
const recIco=(r,c)=>{const s=nrm(r.n);return /soupe|veloute|potage/.test(s)?'soupe':/\bbol\b|curry|chili|salade|oats/.test(s)?'bol':CATS[c][1]};
const foodMap=()=>{const m={};foods().forEach(f=>m[f.id]=f);return m};

/* ---------- état ---------- */
let view='jour',cur=iso(new Date()),metric='w';
function go(v,fromPop){if(!fromPop&&v!==view)history.pushState({v,in:1},'','#'+v);view=v;document.body.dataset.v=v;document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  document.querySelectorAll('nav.tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===(v==='menus'?'courses':v)));render();scrollTo(0,0);$('scroller').scrollTop=0}

function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}

/* ---------- rendu Journée ---------- */
function dayLabel(d){const t=iso(new Date());if(d===t)return"Aujourd'hui";if(d===addDays(t,-1))return'Hier';
  return parse(d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})}
const MI={pdj:['tasse','var(--or)'],dej:['assiette','var(--pk)'],col:['pomme','var(--gr)'],din:['lune','var(--bl)']};
function renderDay(){
  const g=goals(),d=day(cur),t=sum(d.entries),rest=g.k-t.k,over=t.k>g.k*1.03;
  $('dlab').textContent=dayLabel(cur);
  const mac=(i,l,v,m)=>`<div>${ico(i)}<span><b>${nf(v)}<small> / ${nf(m)} g</small></b>${l}</span></div>`;
  $('hero').style.setProperty('--c',over?'var(--or)':'var(--v)');
  $('hero').innerHTML=`<div class="top"><div>${rest>=0?'Il te reste':'Tu as dépassé de'}<div class="num">${nf(Math.abs(rest))} <small>kcal</small></div>${nf(t.k)} mangées sur ${nf(g.k)}</div>${ico('flamme')}</div>
    <div class="fill"><i style="width:${Math.min(100,t.k/g.k*100)}%"></i></div>
    <div class="macs">${mac('pilon','Protéines',t.p,g.p)}${mac('ble','Glucides',t.c,g.c)}${mac('avocat','Lipides',t.f,g.f)}</div>`;
  $('meals').innerHTML=MEALS.map(([m,lab])=>{const es=d.entries.filter(e=>e.m===m),s=sum(es);
    return `<div class="tile meal${es.length?'':' vide'}" style="--mc:${MI[m][1]}"><button class="mt" data-meal="${m}" aria-label="${lab} : ${es.length?'voir le détail':'ajouter un aliment'}"></button>
      <div class="top">${ico(MI[m][0])}<button class="rd" data-add="${m}" aria-label="Ajouter : ${lab}">${ico('plus','','b')}</button></div>
      <div><b>${lab}</b><small>${es.length?nf(s.k)+' kcal · '+nf(s.p)+' g prot.':'Rien de noté'}</small></div></div>`}).join('');
  renderWater(d,g);renderSteps(d);
  const y=day(addDays(cur,-1));$('copyY').style.display=!d.entries.length&&y.entries.length?'flex':'none';
}
/* détail d'un repas : ce qui est noté, retirer, ajouter */
function openMeal(m){
  const lab=MEALS.find(x=>x[0]===m)[1];
  const draw=()=>{const es=day(cur).entries.filter(e=>e.m===m),s=sum(es);
    $('panel').innerHTML=`<div id="mealBox" style="--mc:${MI[m][1]}"><div class="ph"><h2>${ico(MI[m][0])}${lab}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
    ${es.length?`<div class="prev"><div><b>${nf(s.k)}</b><small>kcal</small></div><div><b>${nf(s.p)}</b><small>prot. g</small></div><div><b>${nf(s.c)}</b><small>gluc. g</small></div><div><b>${nf(s.f)}</b><small>lip. g</small></div></div>`:''}
    <ul style="margin-bottom:12px">${es.length?es.map(e=>`<li class="it">${foodIco(e.n)}<div class="nm"><div style="white-space:normal">${esc(e.n)}</div><small>${esc(e.q)} · ${nf1(e.p)} g prot.</small></div><div class="kc">${nf(e.k)}<small>kcal</small></div><button class="x" data-del="${esc(e.id)}" aria-label="Retirer ${esc(e.n)}">×</button></li>`).join(''):'<li class="empty">Rien de noté.</li>'}</ul>
    <button class="btn" data-more>${ico('plus','','b')}Ajouter un aliment</button></div>`;
    $('mealBox').onclick=e=>{const x=e.target.closest('[data-del]');
      if(x){const d=day(cur);put('d_'+cur,{...d,entries:d.entries.filter(i=>i.id!==x.dataset.del)});draw();return}
      if(e.target.closest('[data-more]'))openAdd(m)}};
  draw();openSheet();
}

function renderWater(d,g){
  const cl=d.water||0,goal=g.w*GOURDE,n=Math.max(Math.ceil(g.w),Math.ceil(cl/GOURDE));
  const L=v=>(v/100).toLocaleString('fr-FR',{maximumFractionDigits:2})+' L';
  $('wtxt').textContent=L(cl)+' sur '+L(goal)+(cl>=goal?' · bravo !':'');
  let h='';for(let i=0;i<n;i++){const f=Math.max(0,Math.min(1,(cl-i*GOURDE)/GOURDE)),top=10+44*(1-f);
    h+=`<svg viewBox="4 1 26 54" aria-hidden="true"><rect x="11" y="1.5" width="12" height="7" rx="2.5" fill="#1a1526"/><clipPath id="gc${i}"><rect x="5" y="10" width="24" height="44" rx="8"/></clipPath><rect x="5" y="10" width="24" height="44" rx="8" fill="#69a5d6"/>${f>0?`<rect clip-path="url(#gc${i})" x="5" y="${top}" width="24" height="${54-top}" fill="#1a1526"/>`:''}</svg>`}
  $('gourdes').innerHTML=h;
}
function addWater(cl){const d=day(cur);put('d_'+cur,{...d,water:Math.max(0,(d.water||0)+cl)})}
$('wplus').onclick=()=>addWater(GOURDE);$('whalf').onclick=()=>addWater(GOURDE/2);$('wminus').onclick=()=>addWater(-GOURDE/4);

/* ---------- Programme de salle ---------- */
// [id, exercice, nb de séries à noter (0 = case à cocher seule), séries × reps, alternative]
const PROG={
 p1:{n:'Phase 1 · full body (janvier–février)',goal:3,order:['A','B'],s:{
  A:{n:'Séance A',ex:[
   ['presse','Presse à cuisses',3,'3 × 10–12','Goblet squat avec haltère'],
   ['dchalt','Développé couché haltères (banc plat)',3,'3 × 8–12','Chest press machine'],
   ['tvlarge','Tirage vertical prise large',3,'3 × 10–12','Tractions assistées (élastique)'],
   ['rdl','Soulevé de terre jambes tendues aux haltères (RDL)',3,'3 × 10','Leg curl machine (si le dos tire)'],
   ['elevlat','Élévations latérales haltères',2,'2 × 12–15','Élévations latérales à la poulie'],
   ['marche','Marche inclinée sur tapis',0,'10 min','Vélo']]},
  B:{n:'Séance B',ex:[
   ['goblet','Goblet squat (haltère ou kettlebell)',3,'3 × 10','Presse à cuisses'],
   ['rowassis','Rowing assis (machine ou poulie)',3,'3 × 10–12','Rowing un bras haltère sur banc'],
   ['dihalt','Développé incliné haltères',3,'3 × 10','Chest press machine'],
   ['hipthrust','Hip thrust (Smith machine ou haltère)',3,'3 × 10–12','Pont fessier au sol avec haltère'],
   ['legcurl','Leg curl machine',2,'2 × 12','RDL léger aux haltères'],
   ['bicepstri','Curl biceps + extension triceps à la poulie, enchaînés',2,'2 × 12 chacun','Haltères'],
   ['pallof','Pallof press à la poulie (anti-rotation)',2,'2 × 10 par côté','Planche latérale 2 × 20 s']]}}},
 p2:{n:'Phase 2 · haut / bas du corps (à partir de mars)',goal:4,order:['H1','B1','H2','B2'],s:{
  H1:{n:'Haut 1 (force)',ex:[
   ['dc','Développé couché (Smith machine ou haltères)',4,'4 × 6–8','Chest press machine'],
   ['tv','Tirage vertical ou tractions assistées',4,'4 × 6–10','Tirage vertical prise serrée'],
   ['dmil','Développé militaire haltères assis',3,'3 × 8–10','Shoulder press machine'],
   ['rowinc','Rowing poitrine appuyée (banc incliné, haltères)',3,'3 × 8–10','Rowing assis machine'],
   ['curl','Curl biceps haltères',3,'3 × 10–12','Curl à la poulie'],
   ['triceps','Extension triceps à la poulie',3,'3 × 10–12','Dips assistés ou barre au front haltères']]},
  B1:{n:'Bas 1 (force)',ex:[
   ['squat','Squat (barre ou Smith machine)',4,'4 × 6–8','Presse à cuisses 4 × 8–10'],
   ['rdl','RDL (haltères ou barre)',3,'3 × 8','Leg curl machine'],
   ['fentes','Fentes marchées haltères',3,'3 × 10 par jambe','Fentes arrière'],
   ['legcurl','Leg curl machine',3,'3 × 10–12','RDL un pied, haltère'],
   ['mollets','Mollets debout (machine ou Smith)',3,'3 × 12–15','Mollets sur marche avec haltère'],
   ['deadbug','Dead bug avec charge légère',0,'3 × 8 par côté','Planche 3 × 30 s']]},
  H2:{n:'Haut 2 (volume)',ex:[
   ['dihalt','Développé incliné haltères',3,'3 × 8–12','Chest press incliné machine'],
   ['rowassis','Rowing assis à la poulie',3,'3 × 10–12','Rowing un bras haltère'],
   ['ecarte','Écarté à la poulie ou pec deck',3,'3 × 12–15','Écarté haltères sur banc'],
   ['tvneutre','Tirage vertical prise neutre',3,'3 × 10–12','Pull-over à la poulie'],
   ['elevlat','Élévations latérales',4,'4 × 12–20','À la poulie'],
   ['facepull','Face pull à la poulie',3,'3 × 15','Oiseau haltères']]},
  B2:{n:'Bas 2 (volume)',ex:[
   ['presse','Presse à cuisses',4,'4 × 10–12','Goblet squat'],
   ['hipthrust','Hip thrust (Smith machine ou haltère)',4,'4 × 8–12','Pont fessier au sol chargé'],
   ['bulgare','Fente bulgare haltères (pied arrière sur banc)',3,'3 × 8–10 par jambe','Fentes arrière'],
   ['legext','Leg extension',3,'3 × 12–15','Sissy squat assisté'],
   ['lombaire','Extension lombaire au banc à 45°, poids du corps',0,'3 × 12','Bird dog 3 × 10 par côté'],
   ['swing','Kettlebell swing',0,'3 × 15','Marche inclinée 10 min']]}}}
};
const WARM=['Vélo ou tapis en marche inclinée : 4 min, tranquille','Chat-vache à quatre pattes : 8 répétitions lentes','Bird dog : 2 × 8 par côté, 2 s de pause','Dead bug : 2 × 8 par côté, bas du dos collé au sol','Pont fessier au sol : 2 × 12, 2 s en haut','Étirement des fléchisseurs de hanche : 30 s par côté','Gainage planche : 2 × 20 à 30 s'];
let spPhase=null,spSess=null,spWarmOpen=null;
const logs=()=>Object.keys(S).filter(k=>k.startsWith('w_')).sort().map(k=>({k,...S[k]}));
const defPhase=()=>iso(new Date())<'2027-03-01'?'p1':'p2';
function nextSess(ph){const P=PROG[ph],ls=logs().filter(l=>l.ph===ph&&Object.values(l.ex||{}).some(e=>e.done));
  if(!ls.length)return P.order[0];const last=ls[ls.length-1].s;return P.order[(P.order.indexOf(last)+1)%P.order.length]}
function lastSets(exid,beforeKey){const ls=logs().filter(l=>l.k<beforeKey&&l.ex?.[exid]?.sets?.some(s=>s&&s[0]));const l=ls[ls.length-1];return l?{d:l.d,sets:l.ex[exid].sets.filter(s=>s&&s[0])}:null}
function weekCount(){const t=new Date(),dow=(t.getDay()+6)%7,mon=addDays(iso(t),-dow);
  return new Set(logs().filter(l=>l.d>=mon&&Object.values(l.ex||{}).some(e=>e.done)).map(l=>l.d+l.s)).size}
/* muscle travaillé par exercice : [zone de la silhouette, nom, couleur] */
const Z={cu:['cu','Cuisses','var(--v)'],ar:['cu','Arrière des cuisses','var(--v)'],fe:['fe','Fessiers','var(--v)'],mo:['mo','Mollets','var(--v)'],pe:['pe','Pectoraux','var(--pk)'],do:['do','Dos','var(--bl)'],lo:['ab','Bas du dos','var(--bl)'],ep:['ep','Épaules','var(--or)'],br:['br','Bras','var(--gr)'],ab:['ab','Abdominaux','var(--gr)']};
const MUS={presse:'cu',dchalt:'pe',tvlarge:'do',rdl:'ar',elevlat:'ep',goblet:'cu',rowassis:'do',dihalt:'pe',hipthrust:'fe',legcurl:'ar',bicepstri:'br',pallof:'ab',dc:'pe',tv:'do',dmil:'ep',rowinc:'do',curl:'br',triceps:'br',squat:'cu',fentes:'cu',mollets:'mo',deadbug:'ab',ecarte:'pe',tvneutre:'do',facepull:'ep',bulgare:'cu',legext:'cu',lombaire:'lo',swing:'fe'};
function bodySvg(id,hot){const z=MUS[id]&&Z[MUS[id]][0];
  if(!z)return `<svg class="i body" viewBox="0 0 24 24" style="color:${hot}" aria-hidden="true"><use href="#i-marche"/></svg>`;
  const f=(...k)=>k.includes(z)?hot:'currentColor';
  return `<svg class="body" viewBox="0 0 32 48" aria-hidden="true"><circle cx="16" cy="5" r="4" fill="currentColor"/><circle cx="8.5" cy="13.5" r="3.5" fill="${f('ep')}"/><circle cx="23.5" cy="13.5" r="3.5" fill="${f('ep')}"/><rect x="4.5" y="17.5" width="4" height="13" rx="2" fill="${f('br')}"/><rect x="23.5" y="17.5" width="4" height="13" rx="2" fill="${f('br')}"/><path d="M11.5 11h9a1.5 1.5 0 0 1 1.5 1.5V18.5H10v-6a1.5 1.5 0 0 1 1.5-1.5z" fill="${f('pe','do')}"/><path d="M10.3 19.3h11.4l-.7 4.7h-10z" fill="${f('ab','do')}"/><path d="M10.9 24.8h10.2l.9 3.7H10z" fill="${f('fe')}"/><rect x="10" y="29.3" width="5.5" height="9.2" rx="2.2" fill="${f('cu')}"/><rect x="16.5" y="29.3" width="5.5" height="9.2" rx="2.2" fill="${f('cu')}"/><rect x="10.7" y="39.3" width="4" height="8.2" rx="2" fill="${f('mo')}"/><rect x="17.3" y="39.3" width="4" height="8.2" rx="2" fill="${f('mo')}"/></svg>`}
let spOpen=null;
const spKey=()=>'w_'+iso(new Date())+'_'+spSess;
const spLog=()=>get(spKey())||{d:iso(new Date()),ph:spPhase,s:spSess,ex:{},warm:{}};
function renderSpHead(){const P=PROG[spPhase],wc=weekCount(),log=spLog(),wd=WARM.filter((_,i)=>log.warm?.[i]).length;
  $('spHead').innerHTML=`<div class="tile col" style="--c:var(--gr)"><div class="th">${ico('haltere')}Semaine</div><div class="segs">${Array.from({length:P.goal},(_,i)=>`<i class="${i<wc?'on':''}"></i>`).join('')}</div><div>${wc} sur ${P.goal} séances</div></div>
   <button class="tile col" id="spWT" aria-expanded="${!!spWarmOpen}" style="--c:var(--or)"><div class="th">${ico('etire')}Dos</div><div class="fill"><i style="width:${wd/WARM.length*100}%"></i></div><div>Échauffement ${wd} / ${WARM.length}</div></button>`}
function renderSport(){
  spPhase=spPhase||defPhase();const P=PROG[spPhase];spSess=spSess&&P.s[spSess]?spSess:nextSess(spPhase);
  const key=spKey(),log=spLog(),exs=P.s[spSess].ex;
  renderSpHead();
  $('spTitle').textContent=P.s[spSess].n.replace(/ \(.*/,'');
  $('spPhase').innerHTML=Object.keys(PROG).map(id=>`<button data-ph="${id}" aria-pressed="${id===spPhase}">${id==='p1'?'Phase 1':'Phase 2'}</button>`).join('');
  $('spPhaseName').textContent=P.n.replace(/^Phase \d · /,'').replace(/^./,c=>c.toUpperCase());
  $('spSess').innerHTML=P.order.map(id=>`<button data-ss="${id}" aria-pressed="${id===spSess}">${esc(P.s[id].n.replace(/ \(.*/,''))}</button>`).join('');
  $('spWarm').style.display=spWarmOpen?'':'none';
  $('spWarm').innerHTML=spWarmOpen?`<h2>Échauffement dos et mobilité</h2>${WARM.map((w,i)=>`<div class="shi"><button class="sh" role="checkbox" aria-checked="${!!log.warm?.[i]}" data-wu="${i}"><span class="bx">${log.warm?.[i]?'✓':''}</span><span class="tx">${esc(w)}</span></button></div>`).join('')}`:'';
  const open=exs.some(x=>x[0]===spOpen)?spOpen:exs.find(x=>!log.ex[x[0]]?.done)?.[0];
  $('spEx').innerHTML=exs.map(([id,n,ns,rx,alt])=>{const e=log.ex[id]||{},z=Z[MUS[id]],inf=`${esc(rx)} · ${z?z[1]:'Cardio'}`;
    const ck=`<button class="ck" role="checkbox" aria-checked="${!!e.done}" data-exd="${id}" aria-label="${esc(n)} : fait">${ico('check','','b')}</button>`;
    if(id!==open)return `<div class="card exo${e.done?' fait':''}"><button class="o" data-exo="${id}">${bodySvg(id,z?z[2]:'var(--or)')}<span><b>${esc(n)}</b><small>${inf}</small></span></button>${ck}</div>`;
    const ls=lastSets(id,key);
    const rows=ns?Array.from({length:ns},(_,i)=>{const v=e.sets?.[i]||[];return `<div class="setrow"><span>Série ${i+1}</span><input type="number" inputmode="decimal" step="0.5" min="0" data-kg="${id}:${i}" value="${v[0]??''}" placeholder="${ls?.sets[i]?.[0]??'kg'}" aria-label="Charge série ${i+1} en kg"><span>kg ×</span><input type="number" inputmode="numeric" min="0" data-rp="${id}:${i}" value="${v[1]??''}" placeholder="${ls?.sets[i]?.[1]??'reps'}" aria-label="Répétitions série ${i+1}"></div>`}).join(''):'';
    return `<div class="tile col exoon" style="--c:var(--v)"><div class="hd">${bodySvg(id,'#1a1526')}<div style="flex:1"><h2>${esc(n)}</h2><small>${inf}</small></div>${ck}</div>
      <p>Ou : ${esc(alt)}</p>${ls?`<p>Dernière fois (${esc(parse(ls.d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))}) : ${ls.sets.map(s=>esc(nf1(s[0]))+' kg'+(s[1]?' × '+esc(s[1]):'')).join(', ')}</p>`:''}${rows}
      <button class="pill" data-exn="${id}">${ico('check','','b')}Terminé, exercice suivant</button></div>`}).join('');
  const hist=logs().filter(l=>Object.values(l.ex||{}).some(e=>e.done)).reverse().slice(0,10);
  $('spHist').innerHTML=hist.length?hist.map(l=>{const P2=PROG[l.ph],nd=Object.values(l.ex).filter(e=>e.done).length,tot=P2?.s[l.s]?.ex.length||nd;
    return `<li class="it"><div class="nm"><div>${esc(P2?.s[l.s]?.n||l.s)}</div><small>${esc(parse(l.d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}</small></div><div class="kc">${nd} / ${tot}<small>exercices</small></div><button class="x" data-dw="${esc(l.k)}" aria-label="Supprimer la séance">×</button></li>`}).join(''):'<p class="empty">Aucune séance notée pour l’instant.</p>';
}
// quiet : enregistre sans redessiner, pour ne pas perdre la case en cours de saisie
function spSave(mut,quiet){const key=spKey(),log=JSON.parse(JSON.stringify(spLog()));mut(log);if(quiet){S[key]=log;cache();renderSpHead()}else put(key,log)}
$('v-sport').addEventListener('click',e=>{
  const ph=e.target.closest('[data-ph]');if(ph){spPhase=ph.dataset.ph;spSess=null;spOpen=null;renderSport();return}
  if(e.target.closest('#spWT')){spWarmOpen=!spWarmOpen;renderSport();return}
  const ox=e.target.closest('[data-exo]');if(ox){spOpen=ox.dataset.exo;renderSport();return}
  const nx=e.target.closest('[data-exn]');if(nx){spOpen=null;const id=nx.dataset.exn;spSave(l=>{l.ex[id]=l.ex[id]||{};l.ex[id].done=true});return}
  const ss=e.target.closest('[data-ss]');if(ss){spSess=ss.dataset.ss;spOpen=null;renderSport();return}
  const wu=e.target.closest('[data-wu]');if(wu){spSave(l=>{l.warm=l.warm||{};l.warm[wu.dataset.wu]=!l.warm[wu.dataset.wu]});return}
  const ex=e.target.closest('[data-exd]');if(ex){const id=ex.dataset.exd;spOpen=null;spSave(l=>{l.ex[id]=l.ex[id]||{};l.ex[id].done=!l.ex[id].done});return}
  const dw=e.target.closest('[data-dw]');if(dw){del(dw.dataset.dw);toast('Séance supprimée')}
});
$('v-sport').addEventListener('change',e=>{const t=e.target,a=t.dataset.kg||t.dataset.rp;if(!a)return;const[id,i]=a.split(':'),v=parseFloat(String(t.value).replace(',','.'));
  spOpen=id;let fait=false;
  spSave(l=>{const x=l.ex[id]=l.ex[id]||{};x.sets=x.sets||[];const s=x.sets[+i]=x.sets[+i]||[null,null];s[t.dataset.kg?0:1]=isFinite(v)?v:null;
    if(x.sets.some(s=>s&&s[0]!=null&&s[1]!=null))x.done=true;fait=!!x.done},true);
  $('spEx').querySelector(`[data-exd="${id}"]`)?.setAttribute('aria-checked',fait)});

/* ---------- Pas ---------- */
const STEPGOAL=()=>goals().st||9000;
function renderSteps(d){const n=d.steps||0,g=STEPGOAL();
  $('snum').textContent=nf(n);$('stxt').textContent='sur '+nf(g)+(n>=g?' · bravo !':'');
  $('sbar').style.width=Math.min(100,n/g*100)+'%'}
function setSteps(date,n,src){const d=day(date);put('d_'+date,{...d,steps:Math.max(0,Math.round(n)),stepsSrc:src||'main'})}
$('sedit').onclick=()=>{
  $('panel').innerHTML=`<div class="ph"><h2>${ico('basket','var(--gr)')}Mes pas</h2><button class="x" data-close aria-label="Fermer">×</button></div>
  <form id="sform"><label for="sin">Nombre de pas (${esc(dayLabel(cur))})</label><input id="sin" type="number" inputmode="numeric" min="0" value="${day(cur).steps||''}"><button class="btn" style="margin-top:12px">Enregistrer</button></form>`;
  openSheet();
  $('sform').onsubmit=e=>{e.preventDefault();const v=parseInt(String($('sin').value).replace(/\D/g,''),10);if(isFinite(v)){setSteps(cur,v,'main');closeSheet();toast('Pas enregistrés')}}};
async function pasteSteps(){try{const t=await navigator.clipboard.readText();const m=String(t).replace(/[\s\u202f\u00a0.]/g,'').match(/\d{2,6}/);
  if(!m){toast('Aucun nombre de pas dans le presse-papiers');return}setSteps(cur,parseInt(m[0],10),'sante');$('spaste').classList.remove('hot');toast(nf(parseInt(m[0],10))+' pas importés')}
  catch(e){toast('Autorise « Coller » pour importer tes pas')}}
$('spaste').onclick=pasteSteps;
$('shealth').onclick=()=>{$('spaste').classList.add('hot')};
// lien direct : …/ma-nutrition/?pas=12345 (ou &date=AAAA-MM-JJ)
{const q=new URLSearchParams(location.search),p=q.get('pas');if(p&&/^\d+$/.test(p)){const dt=/^\d{4}-\d\d-\d\d$/.test(q.get('date')||'')?q.get('date'):iso(new Date());setSteps(dt,+p,'sante');history.replaceState(history.state,'',location.pathname+location.hash);setTimeout(()=>toast(nf(+p)+' pas importés'),300)}}

/* ---------- Ajout d'un aliment à un repas ---------- */
let pick=null;
function openAdd(meal){
  const lab=MEALS.find(x=>x[0]===meal)[1];
  $('panel').innerHTML=`<div class="ph"><h2 style="--mc:${MI[meal][1]}">${ico(MI[meal][0])}${esc(lab)}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
  <div style="display:flex;gap:8px"><input id="aq" type="search" placeholder="Poulet, riz, skyr…" aria-label="Rechercher" autocomplete="off" style="flex:1"><button class="rd" id="ascan" aria-label="Scanner un code-barres" style="width:48px;height:48px;border-radius:24px;background:var(--s2)">${ico('scan')}</button></div>
  <div class="pick" id="alist"></div><div id="adet"></div>`;
  pick={meal,item:null};openSheet();
  const fm=foodMap();
  let cqTout=false,vu='';
  const ligne=f=>{if(f.rec){const t=recTot(f),pp=f.por||1;const c=recCat(f,fm);return `<button data-pid="${esc(f.id)}">${ico(recIco(f,c),CATS[c][2])}<div class="nm"><div>${esc(f.n)}<span class="tag">recette</span></div><small>${nf(t.k/pp)} kcal · ${nf1(t.p/pp)} g prot. par portion</small></div></button>`}
    return `<button data-pid="${esc(f.id)}">${foodIco(f.n)}<div class="nm"><div>${esc(f.n)}</div><small>${nf(f.k)} kcal · ${nf1(f.p)} P · ${nf1(f.c)} G · ${nf1(f.f)} L /100 g</small></div></button>`};
  const dessine=o=>{const q=$('aq').value.trim();
    const mine=trier([...recipes().map(r=>({...r,rec:1})),...foods()],q),have=new Set(mine.map(f=>f.id)),cq=cqSearch(q,have);
    const off=o?o.items.filter(f=>!have.has(f.id)):[];
    $('alist').innerHTML=(mine.length?(q?titre('Tes aliments et recettes'):'')+mine.map(ligne).join(''):'')
      +(cq.length?titre('Aliments simples')+(cqTout?cq:cq.slice(0,CQMAX)).map(ligne).join('')+(cq.length>CQMAX&&!cqTout?`<button class="add" type="button" data-cqtout>Voir les ${cq.length-CQMAX} autres</button>`:''):'')
      +(o?titre('Produits du commerce')+off.map(ligne).join('')+offPied(o):'')
      ||`<p class="empty">Aucun résultat. Essaie un autre mot, ou crée l’aliment dans l’onglet Aliments.</p>`;
  };
  const maj=()=>{if($('aq')&&$('alist')&&pick&&!pick.item)dessine(OFFQ.get(offQ($('aq').value)))};
  const list=()=>{const q=$('aq').value.trim();if(q!==vu){vu=q;cqTout=false;$('alist').scrollTop=0}dessine(offCherche(q,maj))};
  $('aq').oninput=list;list();
  $('ascan').onclick=()=>scan(meal);
  $('alist').onclick=e=>{if(e.target.closest('[data-cqtout]')){cqTout=true;maj();return}
    if(e.target.closest('[data-offplus]')){offCharger(offQ($('aq').value),maj);return}
    const b=e.target.closest('[data-pid]');if(!b)return;const id=b.dataset.pid;
    const it=id.startsWith('r_')?{...findRec(id),rec:1}:findFood(id);if(!it)return;pick.item=it;detail()};
}
function detail(){
  const it=pick.item,isR=!!it.rec;
  const quick=isR?[[0.5,'½ portion'],[1,'1 portion'],[1.5,'1,5 portion'],[2,'2 portions']]
    :(it.u&&/soupe/.test(it.un)?[[r1(it.u*0.4),'1 c. à café'],[r1(it.u*0.8),'2 c. à café'],[it.u,'1 c. à soupe'],[it.u*2,'2 c. à soupe']]
      :it.u&&/café/.test(it.un)?[[it.u,'1 c. à café'],[it.u*2,'2 c. à café'],[it.u*3,'1 c. à soupe']]
      :it.u?[[it.u,'1 '+it.un],[it.u*2,'2 '+it.un+(/[sx]$|\s/.test(it.un)?'':'s')]]:[]).concat(it.u&&it.u<=15?[[5,'5 g'],[10,'10 g'],[20,'20 g']]:[[50,'50 g'],[100,'100 g'],[150,'150 g'],[200,'200 g']]);
  $('alist').style.display='none';$('aq').parentElement.style.display='none';
  $('adet').innerHTML=`<button class="add" id="aback" style="margin-bottom:10px">‹ Changer d’aliment</button>
   <h2>${esc(it.n)}</h2>
   <label for="aw" style="margin-top:12px">${isR?'Nombre de portions':'Poids en grammes'}</label>
   <input id="aw" type="number" inputmode="decimal" step="${isR?0.5:1}" min="0" value="${isR?1:(it.u||100)}">
   <div class="quick">${quick.map(([v,l])=>`<button data-q="${v}">${esc(l)}</button>`).join('')}</div>
   ${isR?'<h2 style="font-size:16px;margin:12px 0 2px">Ingrédients pour 1 portion</h2><p class="note" style="margin:0 0 4px">Décoche ce que tu n’as pas, ou ajuste les grammes.</p><div id="aings"></div>':''}
   <div class="prev" id="apv"></div>
   <button class="btn" id="aok">Ajouter</button>`;
  let ings=[];
  if(isR){const fm={};foods().forEach(f=>fm[f.id]=f);const pp=it.por||1;
    ings=(it.items||[]).map(i=>({fid:i.fid,f:fm[i.fid]||i.snap,n:fm[i.fid]?.n||'Ingrédient',g:Math.round(i.g/pp),on:true})).filter(x=>x.f);
    $('aings').innerHTML=ings.map((x,n)=>`<div style="display:grid;grid-template-columns:34px minmax(0,1fr) 84px 18px;gap:6px;align-items:center;margin-top:4px">
      <button class="sh" role="checkbox" aria-checked="true" data-ig="${n}" aria-label="${esc(x.n)}" style="padding:0"><span class="bx">✓</span></button>
      <span style="font-size:14px" id="ign${n}">${esc(x.n)}</span>
      <input type="number" inputmode="decimal" min="0" data-igg="${n}" value="${x.g}" style="height:40px;text-align:right;padding:0 8px" aria-label="Grammes de ${esc(x.n)}"><span class="note" style="margin:0">g</span></div>`).join('');
    $('aings').onclick=e=>{const b=e.target.closest('[data-ig]');if(!b)return;const x=ings[+b.dataset.ig];x.on=!x.on;b.setAttribute('aria-checked',x.on);b.querySelector('.bx').textContent=x.on?'✓':'';
      $('ign'+b.dataset.ig).style.cssText='font-size:14px'+(x.on?'':';color:var(--mute);text-decoration:line-through');calc()};
    $('aings').oninput=e=>{const i=e.target.dataset.igg;if(i==null)return;ings[+i].g=parseFloat(String(e.target.value).replace(',','.'))||0;calc()};}
  const calc=()=>{const v=parseFloat(String($('aw').value).replace(',','.'))||0;let m;
    if(isR){m={k:0,p:0,c:0,f:0};ings.forEach(x=>{if(x.on)for(const k of['k','p','c','f'])m[k]+=x.f[k]*x.g/100*v})}
    else m={k:it.k*v/100,p:it.p*v/100,c:it.c*v/100,f:it.f*v/100};
    $('apv').innerHTML=`<div><b>${nf(m.k)}</b><small>kcal</small></div><div><b>${nf1(m.p)}</b><small>prot. g</small></div><div><b>${nf1(m.c)}</b><small>gluc. g</small></div><div><b>${nf1(m.f)}</b><small>lip. g</small></div>`;
    $('aok').disabled=!(v>0);return{v,m}};
  $('aw').oninput=calc;calc();
  $('adet').querySelector('.quick').onclick=e=>{const b=e.target.closest('[data-q]');if(b){$('aw').value=b.dataset.q;calc()}};
  $('aback').onclick=()=>{pick.item=null;$('adet').innerHTML='';$('alist').style.display='';$('aq').parentElement.style.display='flex';$('aq').focus()};
  $('aok').onclick=()=>{const{v,m}=calc();if(!(v>0))return;
    const d=day(cur),q=isR?(nf1(v)+' portion'+(v>1?'s':'')):(nf(v)+' g');
    const off=ings.filter(x=>!x.on).map(x=>x.n.split(/[ ,(]/)[0].toLowerCase());
    const e={id:uid(),m:pick.meal,fid:it.id,n:it.n+(off.length?' (sans '+off.join(', ')+')':''),q,v,k:r1(m.k),p:r1(m.p),c:r1(m.c),f:r1(m.f),at:Date.now()};
    if(it.off&&!get('f_'+it.id)){const{off:_,...f}=it;S['f_'+it.id]=f} // un produit mangé rejoint « Tes aliments »
    put('d_'+cur,{...d,entries:[...d.entries,e]});closeSheet();toast(it.n+' ajouté');};
}

/* ---------- Aliments ---------- */
let fTout=false,fVu='';
const fMaj=()=>{if(view==='aliments')dessineFoods(OFFQ.get(offQ($('fq').value)))};
function renderFoods(){const q=$('fq').value.trim();if(q!==fVu){fVu=q;fTout=false}dessineFoods(offCherche(q,fMaj))}
function dessineFoods(o){
  const q=$('fq').value.trim(),mine=trier(foods(),q),have=new Set(mine.map(f=>f.id)),cq=cqSearch(q,have),off=o?o.items.filter(f=>!have.has(f.id)):[];
  const li=f=>`<li><button class="it" style="width:100%;text-align:left" data-ef="${esc(f.id)}">${foodIco(f.n)}<div class="nm"><div>${esc(f.n)}${f.cq||f.off||f.base?'':'<span class="tag">perso</span>'}</div><small>${nf1(f.p)} g prot. · ${nf1(f.c)} g gluc. · ${nf1(f.f)} g lip.${f.u?' · 1 '+esc(f.un)+' = '+nf(f.u)+' g':''}</small></div><div class="kc">${nf(f.k)}<small>kcal</small></div></button></li>`;
  $('flist').innerHTML=(mine.length?(q?`<li>${titre('Tes aliments')}</li>`:'')+mine.map(li).join(''):'')
    +(cq.length?`<li>${titre('Aliments simples')}</li>`+(fTout?cq:cq.slice(0,CQMAX)).map(li).join('')+(cq.length>CQMAX&&!fTout?`<li><button class="add" type="button" data-cqtout>Voir les ${cq.length-CQMAX} autres</button></li>`:''):'')
    +(o?`<li>${titre('Produits du commerce')}</li>`+off.map(li).join('')+`<li>${offPied(o)}</li>`:'')
    ||'<li class="empty">Aucun aliment trouvé.</li>';
}
function editFood(id){
  const f=id?findFood(id):{n:'',k:'',p:'',c:'',f:'',u:'',un:''};
  $('panel').innerHTML=`<div class="ph"><h2>${id?'Modifier l’aliment':'Nouvel aliment'}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
  <div id="photoBox" style="display:none;margin-bottom:12px"><label class="btn" for="fphoto" style="font-size:16px;cursor:pointer;color:var(--dk);margin:0">Photographier l’étiquette</label>
  <input id="fphoto" type="file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0">
  <p class="note" id="photoMsg">Prends en photo le tableau nutritionnel et le nom du produit : Claude remplit la fiche, tu n’as plus qu’à vérifier.</p></div>
  <p class="note" id="manualNote">Recopie le tableau « valeurs nutritionnelles pour 100 g » de l’étiquette.</p>
  <form id="ff"><label for="fn">Nom</label><input id="fn" required value="${esc(f.n)}" placeholder="Ex. : Skyr Siggi’s vanille">
  <div class="row" style="margin-top:8px"><div><label for="fk">Calories (kcal)</label><input id="fk" type="number" inputmode="decimal" step="any" required value="${esc(f.k)}"></div>
  <div><label for="fp">Protéines (g)</label><input id="fp" type="number" inputmode="decimal" step="any" required value="${esc(f.p)}"></div></div>
  <div class="row" style="margin-top:8px"><div><label for="fc">Glucides (g)</label><input id="fc" type="number" inputmode="decimal" step="any" value="${esc(f.c)}"></div>
  <div><label for="fl">Lipides (g)</label><input id="fl" type="number" inputmode="decimal" step="any" value="${esc(f.f)}"></div></div>
  <div class="row" style="margin-top:8px"><div><label for="fun">Unité (facultatif)</label><input id="fun" value="${esc(f.un)}" placeholder="pot, tranche…"></div>
  <div><label for="fu">Poids d’une unité (g)</label><input id="fu" type="number" inputmode="decimal" step="any" value="${esc(f.u||'')}"></div></div>
  <button class="btn" style="margin-top:14px">Enregistrer</button>
  ${id&&!f.cq&&!f.off?`<button type="button" class="btn ghost" id="fdel" style="margin-top:8px">${f.base?'Masquer de la liste':'Supprimer'}</button>`:''}</form>`;
  openSheet();
  setupPhoto();
  const num=i=>parseFloat(String($(i).value).replace(',','.'))||0;
  $('ff').onsubmit=e=>{e.preventDefault();const nid=id||'c_'+uid();
    const un=$('fun').value.trim(),u=num('fu');
    put('f_'+nid,{id:nid,n:$('fn').value.trim(),k:num('fk'),p:num('fp'),c:num('fc'),f:num('fl'),u:un&&u?u:0,un:un&&u?un:''});closeSheet();toast('Aliment enregistré')};
  if($('fdel'))$('fdel').onclick=()=>{if(f.base)put('f_'+id,{id,hidden:1});else del('f_'+id);closeSheet();toast(f.base?'Aliment masqué':'Aliment supprimé')};
}

/* ---------- Lecture d'étiquette par Claude ---------- */
let sampleP=null;
const getSample=()=>sampleP||(sampleP=(async()=>{try{const s=await window.claude?.use?.('sample');if(!s)return null;const l=await s.limits?.();return l&&l.images===false?null:s}catch(e){return null}})());
function shrink(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);
  img.onload=()=>{const m=1600,r=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error('image')),'image/jpeg',.85)};
  img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('image'))};img.src=u})}
async function setupPhoto(){
  const s=await getSample();if(!s||!$('photoBox'))return;
  $('photoBox').style.display='block';$('manualNote').textContent='Ou recopie toi-même le tableau « pour 100 g » de l’étiquette.';
  $('fphoto').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;const msg=$('photoMsg');
    msg.textContent='Lecture de l’étiquette…';
    try{const blob=await shrink(file);
      const r=await s.json(`Tu lis la photo d'un emballage alimentaire. Renvoie uniquement un objet JSON : {"nom": nom du produit en français avec la marque si visible, "kcal": énergie en kcal pour 100 g ou 100 ml, "proteines": g pour 100 g, "glucides": g pour 100 g, "lipides": g pour 100 g, "portion_g": poids d'une portion ou d'une unité en g si indiqué sinon null, "portion_nom": nom court de l'unité (pot, tranche, biscuit, barre…) si indiqué sinon null, "lisible": true si le tableau nutritionnel est lisible sinon false}. Utilise toujours la colonne « pour 100 g » et jamais la colonne par portion. Si une valeur n'apparaît pas, mets null.`,{images:[blob],modelTier:'default'});
      if(!r||r.lisible===false){msg.textContent='Je n’arrive pas à lire le tableau. Reprends la photo de plus près, bien à plat et sans reflet.';return}
      const set=(i,v)=>{if(v!=null&&v!==''&&$(i))$(i).value=typeof v==='number'?r1(v):String(v)};
      set('fn',r.nom);set('fk',r.kcal);set('fp',r.proteines);set('fc',r.glucides);set('fl',r.lipides);
      if(r.portion_g&&r.portion_nom){set('fu',r.portion_g);set('fun',r.portion_nom)}
      msg.textContent='Fiche remplie. Vérifie les valeurs avec l’étiquette puis enregistre.';
    }catch(err){msg.textContent=err?.code==='not_granted'?'La lecture par Claude n’est pas autorisée sur cet appareil. Recopie les valeurs à la main.':err?.code==='rate_limited'?'Trop de demandes pour le moment, réessaie dans quelques minutes.':'La lecture a échoué. Réessaie, ou recopie les valeurs à la main.'}
    e.target.value='';};
}

/* ---------- Scan de code-barres + Open Food Facts ---------- */
let zxP=null,reader=null,scanMeal=null,stream=null,busy=false;
const loadZx=()=>zxP||(zxP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='zxing.min.js';sc.onload=()=>res(window.ZXing);sc.onerror=rej;document.head.appendChild(sc)}));
async function scan(meal){
  scanMeal=meal||null;busy=false;$('scanCode').value='';$('scanMsg').textContent='Ouverture de la caméra…';
  $('scanSheet').classList.add('on');document.body.style.overflow='hidden';openLayer();
  try{const Z=await loadZx();const hints=new Map();hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E]);
    reader=new Z.BrowserMultiFormatReader(hints,300);
    await reader.decodeFromConstraints({video:{facingMode:'environment',width:{ideal:1280}}},$('scanVideo'),r=>{if(r&&!busy){busy=true;navigator.vibrate?.(60);lookup(r.getText())}});
    $('scanMsg').textContent='Place le code-barres dans le cadre.';
  }catch(e){$('scanMsg').textContent='Caméra indisponible. Autorise l’accès à la caméra, ou tape les chiffres du code ci-dessous.'}
}
function stopScan(keep){try{reader?.reset()}catch(e){}reader=null;$('scanSheet').classList.remove('on');if(!$('sheet').classList.contains('on'))document.body.style.overflow='';if(!keep)closeLayer()}
$('scanClose').onclick=()=>stopScan();
$('scanForm').onsubmit=e=>{e.preventDefault();const c=$('scanCode').value.replace(/\D/g,'');if(c.length>=8){busy=true;lookup(c)}};
async function lookup(code){
  $('scanMsg').textContent='Code '+code+' : recherche du produit…';
  const id='off_'+code;
  if(get('f_'+id)){return found(id)}
  try{const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(code)+'.json?fields=product_name_fr,product_name,brands,nutriments,serving_quantity');
    const d=await r.json();const p=d.product;const n=p?.nutriments||{};
    const kc=n['energy-kcal_100g']??(n['energy_100g']!=null?n['energy_100g']/4.184:null);
    if(!p||kc==null){$('scanMsg').textContent='Produit introuvable ou sans valeurs nutritionnelles. Tu peux le créer à la main dans Aliments.';busy=false;return}
    const name=[(p.product_name_fr||p.product_name||'Produit '+code).trim(),(p.brands||'').split(',')[0].trim()].filter(Boolean).join(' · ');
    const sq=parseFloat(p.serving_quantity)||0;
    put('f_'+id,{id,n:name,k:r1(kc),p:r1(n.proteins_100g),c:r1(n.carbohydrates_100g),f:r1(n.fat_100g),u:sq>0?r1(sq):0,un:sq>0?'portion':'',ean:code});
    found(id);
  }catch(e){$('scanMsg').textContent='Pas de connexion à Open Food Facts. Réessaie quand tu as du réseau.';busy=false}
}
function found(id){const meal=scanMeal;stopScan(true);toast('Produit trouvé');
  if(meal){if(!$('sheet').classList.contains('on'))openAdd(meal);pick.item=findFood(id);detail()}
  else editFood(id)}
$('scanFood').onclick=()=>scan(null);

/* ---------- Sauvegarde ---------- */
$('bkSave').onclick=async()=>{
  try{const data=JSON.stringify({app:'ezko-nutri',v:2,at:new Date().toISOString(),chiffre:await Coffre.exporter()});
    const name='nutrition-'+iso(new Date())+'.json',file=new File([data],name,{type:'application/json'});
    if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:name});}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
    S._lastBackup=Date.now();cache();setSync();toast('Sauvegarde chiffrée créée');
  }catch(e){if(e?.name!=='AbortError')toast('Sauvegarde impossible')}
};
// accepte les sauvegardes chiffrées (v2) et les anciennes, en clair
async function restore(text){let o;try{o=JSON.parse(text)}catch(e){toast('Fichier illisible');return}
  if(!o||typeof o!=='object'){toast('Fichier illisible');return}
  if(!o.chiffre)return fusionner(o.data&&typeof o.data==='object'?o.data:o);
  const d=await Coffre.essayerCle(o.chiffre);if(d)return fusionner(d);
  $('panel').innerHTML=`<div class="ph"><h2>${ico('cadenas')}Ouvrir la sauvegarde</h2><button class="x" data-close aria-label="Fermer">×</button></div>
  <form id="bform"><p class="note" style="margin-top:0">Tape le mot de passe que tu avais le jour de cette sauvegarde.</p>${Coffre.CHAMP('bmdp','Mot de passe de la sauvegarde','off')}<p class="vmsg" id="bmsg" role="alert"></p><button class="btn" id="bok">Restaurer</button></form>`;
  openSheet();
  $('bform').onsubmit=async e=>{e.preventDefault();$('bok').disabled=true;$('bmsg').textContent='';
    try{const d=await Coffre.ouvrirSauvegarde(o.chiffre,$('bmdp').value);closeSheet();fusionner(d)}
    catch(x){if($('bok')){$('bok').disabled=false;$('bmsg').textContent='Mot de passe incorrect, ou fichier abîmé.'}}}}
function fusionner(d){d=Coffre.propre(d);const keys=Object.keys(d);if(!keys.length){toast('Aucune donnée trouvée');return}
  keys.forEach(k=>S[k]=d[k]);cache();render();setSync();toast(keys.length+' éléments restaurés')}
$('bkFile').onchange=async e=>{const f=e.target.files?.[0];if(f)restore(await f.text());e.target.value=''};
$('bkImport').onclick=()=>{const t=$('bkPaste').value.trim();if(t){restore(t);$('bkPaste').value=''}};

/* ---------- Sécurité ---------- */
function renderSecu(){document.querySelectorAll('#scDel [data-dl]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dl===(S._lock||5)))}
renderSecu();
$('scDel').onclick=e=>{const b=e.target.closest('[data-dl]');if(b){S._lock=+b.dataset.dl;cache();renderSecu()}};
$('scLock').onclick=()=>Coffre.verrouiller();
$('scMdp').onclick=()=>{
  $('panel').innerHTML=`<div class="ph"><h2>${ico('cadenas')}Changer le mot de passe</h2><button class="x" data-close aria-label="Fermer">×</button></div>
  <form id="cform">${Coffre.formNouveau()}<p class="note">Tes anciennes sauvegardes gardent leur ancien mot de passe.</p><p class="vmsg" id="cmsg" role="alert"></p><button class="btn" id="cok">Changer</button></form>`;
  Coffre.brancherVoir();Coffre.brancherBitw(t=>$('cmsg').textContent=t);openSheet();
  $('cform').onsubmit=async e=>{e.preventDefault();const n=Coffre.lireNouveau();if(n.err){$('cmsg').textContent=n.err;return}
    $('cok').disabled=true;const err=await Coffre.changer($('va').value,n.mdp,()=>S);
    if(err){if($('cok')){$('cok').disabled=false;$('cmsg').textContent=err}return}
    closeSheet();renderSecu();toast('Mot de passe changé')}};
Coffre.surveiller(()=>S._lock||5);

/* ---------- Recettes ---------- */
let rcat='';
function renderRecs(){
  const fm=foodMap(),rs=recipes().map(r=>{const t=recTot(r),pp=r.por||1,c=recCat(r,fm);return{r,pp,c,k:t.k/pp,p:t.p/pp,i:recIco(r,c)}});
  $('rcats').innerHTML=`<button data-rc="" aria-pressed="${!rcat}" style="--c:var(--ink)">Toutes</button>`+Object.entries(CATS).map(([id,[l,i,c]])=>`<button data-rc="${id}" aria-pressed="${rcat===id}" aria-label="${l}" style="--c:${c}">${ico(i)}</button>`).join('');
  const inf=x=>`${nf(x.k)} kcal · ${nf(x.p)} g prot.`,perso=x=>x.r.base?'':' <span class="tag">perso</span>';
  const big=x=>`<button class="tile rt une" data-er="${esc(x.r.id)}" style="--c:${CATS[x.c][2]}"><span><b>${esc(x.r.n)}</b><small>${x.pp} portions · ${inf(x)} par portion</small></span>${ico(x.i)}</button>`;
  const til=x=>`<button class="tile rt" data-er="${esc(x.r.id)}" style="--c:${CATS[x.c][2]}">${ico(x.i)}<span><b>${esc(x.r.n)}</b><small>${inf(x)}</small></span></button>`;
  const lig=x=>`<button class="rr" data-er="${esc(x.r.id)}">${ico(x.i,CATS[x.c][2])}<span><b>${esc(x.r.n)}${perso(x)}</b><small>${inf(x)}</small></span>${ico('d')}</button>`;
  const f=rs.filter(x=>!rcat||x.c===rcat),bat=f.filter(x=>x.pp>1),por=f.filter(x=>x.pp<=1),[une,...reste]=bat;
  $('rlist').innerHTML=(rcat?`<h2 style="color:${CATS[rcat][2]}">${CATS[rcat][0]}</h2>`:'')+
    (bat.length?`<div class="sect"${rcat?'':' style="margin-top:0"'}><h2>Batch cooking</h2><p class="note">À préparer le dimanche. Valeurs par portion.</p></div>${big(une)}<div class="two">${reste.map(til).join('')}</div>`:'')+
    (por.length?`<div class="sect"><h2>À la portion</h2><p class="note">À faire au jour le jour, pour 1 repas.</p></div>${por.map(lig).join('')}`:'')+
    (f.length?'':'<p class="empty">Aucune recette ici pour l’instant.</p>');
}
$('rcats').onclick=e=>{const b=e.target.closest('[data-rc]');if(b){rcat=b.dataset.rc;renderRecs()}};
function editRec(id){
  const r=id?JSON.parse(JSON.stringify(findRec(id))):{id:'r_'+uid(),n:'',por:4,items:[],how:''};const isBase=!!r.base;delete r.base;
  const fl=foods();
  const opts=sel=>fl.map(f=>`<option value="${esc(f.id)}"${f.id===sel?' selected':''}>${esc(f.n)}</option>`).join('');
  const draw=()=>{const t=recTot(r),pp=r.por||1;
    $('panel').innerHTML=`<div class="ph"><h2>${id?'Modifier la recette':'Nouvelle recette'}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
    <label for="rn">Nom</label><input id="rn" value="${esc(r.n)}" placeholder="Ex. : Chili con carne">
    <label for="rp" style="margin-top:8px">Nombre de portions</label><input id="rp" type="number" inputmode="numeric" min="1" value="${pp}">
    <h2 style="margin:16px 0 8px;font-size:16px">Ingrédients (poids crus)</h2>
    <div id="ri">${r.items.map((i,n)=>`<div class="ing"><select data-i="${n}" aria-label="Ingrédient">${opts(i.fid)}</select><input data-g="${n}" type="number" inputmode="decimal" value="${i.g}" aria-label="Grammes"><button class="x" data-ri="${n}" aria-label="Retirer">×</button></div>`).join('')}</div>
    <button class="add" id="radd">+ Ingrédient</button>
    <div class="prev"><div><b>${nf(t.k/pp)}</b><small>kcal</small></div><div><b>${nf1(t.p/pp)}</b><small>prot. g</small></div><div><b>${nf1(t.c/pp)}</b><small>gluc. g</small></div><div><b>${nf1(t.f/pp)}</b><small>lip. g</small></div></div>
    <p class="note" style="margin-top:-6px">Par portion. Recette entière : ${nf(t.k)} kcal, ${nf(t.g)} g d’ingrédients crus.</p>
    <label for="rhow">Préparation</label><textarea id="rhow" rows="4" style="margin-bottom:12px">${esc(r.how||'')}</textarea>
    <button class="btn" id="rsave">Enregistrer</button>
    ${id?`<button class="btn ghost" id="rdel" style="margin-top:8px">${isBase?'Masquer cette recette':'Supprimer la recette'}</button>`:''}`;
    const P=$('panel');
    $('rn').oninput=e=>r.n=e.target.value;$('rhow').oninput=e=>r.how=e.target.value;
    $('rp').onchange=e=>{r.por=Math.max(1,parseFloat(e.target.value)||1);draw()};
    P.querySelectorAll('[data-i]').forEach(s=>s.onchange=()=>{r.items[+s.dataset.i].fid=s.value;draw()});
    P.querySelectorAll('[data-g]').forEach(s=>s.onchange=()=>{r.items[+s.dataset.g].g=parseFloat(s.value)||0;draw()});
    P.querySelectorAll('[data-ri]').forEach(b=>b.onclick=()=>{r.items.splice(+b.dataset.ri,1);draw()});
    $('radd').onclick=()=>{r.items.push({fid:fl[0].id,g:100});draw();const s=P.querySelectorAll('[data-i]');s[s.length-1]?.focus()};
    $('rsave').onclick=()=>{if(!r.n.trim()){$('rn').focus();toast('Donne un nom à ta recette');return}
      const fm={};fl.forEach(f=>fm[f.id]=f);
      r.items=r.items.filter(i=>i.g>0).map(i=>({fid:i.fid,g:i.g,snap:fm[i.fid]?{k:fm[i.fid].k,p:fm[i.fid].p,c:fm[i.fid].c,f:fm[i.fid].f}:i.snap}));
      put(r.id,r);closeSheet();toast('Recette enregistrée')};
    if(id)$('rdel').onclick=()=>{if(isBase)put(id,{id,hidden:1});else del(id);closeSheet();toast(isBase?'Recette masquée':'Recette supprimée')};
  };
  draw();openSheet();
}

/* ---------- Suivi ---------- */
const measures=()=>Object.keys(S).filter(k=>k.startsWith('m_')).map(k=>({d:k.slice(2),...S[k]})).sort((a,b)=>a.d<b.d?-1:1);
function renderSuivi(){setSync();
  const g=goals();for(const k of['k','p','c','f','w','st'])if(document.activeElement!==$('g'+k))$('g'+k).value=g[k];
  if(!$('mdate').value)$('mdate').value=iso(new Date());
  const ms=measures(),ws=ms.filter(m=>m.w);
  const last=ws[ws.length-1],first=ws[0];
  const recent=last?ws.filter(m=>m.d>addDays(last.d,-7)):[];
  const avg=recent.length?recent.reduce((s,m)=>s+m.w,0)/recent.length:0;
  const tt=ms.filter(m=>m.t),lt=tt[tt.length-1],ft=tt[0];
  const sign=v=>(v>0?'+':v<0?'−':'')+nf1(Math.abs(v));
  $('mstats').innerHTML=`<div><small>Moyenne 7 j</small><b>${avg?nf1(avg):'–'}</b><small>kg</small></div>
   <div><small>Évolution</small><b>${last&&first!==last?sign(last.w-first.w):'–'}</b><small>kg</small></div>
   <div><small>Tour de taille</small><b>${lt?nf1(lt.t):'–'}</b><small>${lt&&ft!==lt?sign(lt.t-ft.t)+' cm':'cm'}</small></div>`;
  $('mlist').innerHTML=ms.length?ms.slice().reverse().slice(0,30).map(m=>`<li class="it"><div class="nm"><div>${esc(parse(m.d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'long',year:'numeric'}))}</div></div><div class="kc">${m.w?nf1(m.w)+' kg':''}${m.t?`<small>${nf1(m.t)} cm</small>`:''}</div><button class="x" data-dm="${esc(m.d)}" aria-label="Supprimer la mesure">×</button></li>`).join(''):'<p class="empty">Aucune mesure. Pèse-toi le matin à jeun, 2 à 3 fois par semaine.</p>';
  // moyennes nutrition
  const days=Object.keys(S).filter(k=>k.startsWith('d_')&&S[k].entries?.length&&k.slice(2)<=iso(new Date())).sort().slice(-7);
  if(days.length){const t=days.map(k=>sum(S[k].entries)).reduce((a,b)=>({k:a.k+b.k,p:a.p+b.p,c:a.c+b.c,f:a.f+b.f}),{k:0,p:0,c:0,f:0}),n=days.length;
    $('week').innerHTML=`<div class="prev"><div><b>${nf(t.k/n)}</b><small>kcal</small></div><div><b>${nf(t.p/n)}</b><small>prot. g</small></div><div><b>${nf(t.c/n)}</b><small>gluc. g</small></div><div><b>${nf(t.f/n)}</b><small>lip. g</small></div></div><p class="note">Sur ${n} jour${n>1?'s':''} noté${n>1?'s':''}. Objectif : ${nf(g.k)} kcal et ${nf(g.p)} g de protéines.</p>`}
  else $('week').innerHTML='<p class="empty">Note tes repas quelques jours pour voir tes moyennes.</p>';
  const sd=Object.keys(S).filter(k=>k.startsWith('d_')&&S[k].steps>0&&k.slice(2)<=iso(new Date())).sort().slice(-7);
  if(sd.length)$('week').insertAdjacentHTML('beforeend',`<p class="note"><strong style="color:var(--ink)">${nf(sd.reduce((a,k)=>a+S[k].steps,0)/sd.length)} pas</strong> par jour en moyenne sur ${sd.length} jour${sd.length>1?'s':''} (objectif ${nf(STEPGOAL())}).</p>`);
  drawChart();
}
function drawChart(){
  const svg=$('chart'),W=svg.clientWidth||320,H=220,isW=metric==='w';
  $('ctitle').textContent=isW?'Poids':'Tour de taille';
  $('sw').setAttribute('aria-pressed',isW);$('st').setAttribute('aria-pressed',!isW);
  const pts=measures().filter(m=>isW?m.w:m.t).map(m=>({x:parse(m.d).getTime(),y:isW?m.w:m.t,d:m.d}));
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" fill="#b3aac5" font-size="14" text-anchor="middle">${pts.length?'Encore une mesure pour tracer la courbe':'Ta courbe apparaîtra ici'}</text>`;
    $('cnote').textContent=isW?'La zone verte marque l’objectif de 82 à 84 kg.':'';return}
  const L=38,R=12,T=14,B=26;
  let ys=pts.map(p=>p.y);if(isW)ys=ys.concat([82,84]);
  let lo=Math.floor(Math.min(...ys)-1),hi=Math.ceil(Math.max(...ys)+1);
  const x0=pts[0].x,x1=pts[pts.length-1].x||x0+1;
  const X=x=>L+(x-x0)/((x1-x0)||1)*(W-L-R),Y=y=>T+(hi-y)/(hi-lo)*(H-T-B);
  const step=Math.max(1,Math.ceil((hi-lo)/5));
  let s='';
  for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)s+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#3a324c"/><text x="${L-6}" y="${Y(v)+4}" fill="#b3aac5" font-size="12" text-anchor="end">${v}</text>`;
  if(isW)s+=`<rect x="${L}" width="${W-L-R}" y="${Y(84)}" height="${Y(82)-Y(84)}" fill="#a5dcaa" opacity=".2"/><text x="${W-R-4}" y="${Y(84)-4}" fill="#a5dcaa" font-size="12" font-weight="700" text-anchor="end">objectif</text>`;
  // moyenne glissante 7 jours
  const avg=pts.map(p=>{const w=pts.filter(q=>q.x<=p.x&&q.x>p.x-7*864e5);return{x:p.x,y:w.reduce((a,b)=>a+b.y,0)/w.length}});
  s+=`<polyline fill="none" stroke="#b9a5f5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${avg.map(p=>X(p.x)+','+Y(p.y)).join(' ')}"/>`;
  s+=pts.map(p=>`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="#f4f1fa"><title>${esc(p.d)} : ${nf1(p.y)}</title></circle>`).join('');
  const fd=d=>parse(d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
  s+=`<text x="${L}" y="${H-6}" fill="#b3aac5" font-size="12">${esc(fd(pts[0].d))}</text><text x="${W-R}" y="${H-6}" fill="#b3aac5" font-size="12" text-anchor="end">${esc(fd(pts[pts.length-1].d))}</text>`;
  svg.innerHTML=s;
  $('cnote').textContent='Les points sont tes mesures, la ligne leur moyenne sur 7 jours'+(isW?'. La zone verte marque l’objectif de 82 à 84 kg.':'.');
}

/* ---------- Courses ---------- */
/* ---------- Planificateur de courses : repas à la maison ---------- */
const RAYON={};[['Viandes et poissons','poulet boeuf5 roti saumon cabillaud thon jambon escdinde porc_filet crevettes steak cuissepoulet colin sardines'],['Frais','oeuf oeufdur blancoeuf skyr ygrec lait creme15 fblanc emmental feta'],['Féculents','avoine riz quinoa pates pdt patate wrap lentilles boulgour pain semoule'],['Fruits et légumes','courgette poivron oignon brocoli salade tomate hverts frouges banane pomme legumes poireau carotte epinards legumes_poelee petitspois ratatouille']].forEach(([r,ids])=>ids.split(' ').forEach(i=>RAYON['b_'+i]=r));
const RORDER=['Viandes et poissons','Frais','Féculents','Fruits et légumes','Épicerie'];
const ALT_F={b_poulet:'escalopes de dinde',b_boeuf5:'dinde hachée',b_roti:'filet mignon de porc',b_saumon:'truite ou maquereau',b_cabillaud:'colin ou merlu',b_thon:'sardines',b_jambon:'blanc de dinde en tranches',b_skyr:'fromage blanc 0 %',b_ygrec:'skyr',b_riz:'boulgour',b_quinoa:'boulgour ou semoule',b_pates:'pâtes classiques',b_pdt:'patate douce',b_patate:'pommes de terre',b_wrap:'pains pita',b_courgette:'aubergine ou poivrons',b_cuissepoulet:'pilons de poulet',b_colin:'merlu ou cabillaud',b_emmental:'comté ou mozzarella',b_fblanc:'skyr',b_semoule:'boulgour',b_poischiches:'lentilles cuites',b_escdinde:'blanc de poulet',b_poivron:'tomates',b_brocoli:'chou-fleur ou haricots verts',b_hverts:'brocoli',b_frouges:'1 pomme ou 1 poire',b_banane:'pomme ou poire',b_pomme:'poire ou clémentines',b_amandes:'noix'};
const PLAN_DEF={pdj:['r_plan_bol','r_plan_bol','r_plan_oats','r_plan_bol','r_plan_pancakes'],dej:['r_plan_box','r_plan_wrap','r_plan_chili','r_idee_curry','r_plan_box'],col:['r_plan_col1','r_plan_col2'],din:['r_plan_omelette','r_plan_saumon','r_plan_pates','r_plan_steak','r_plan_cabillaud']};
const MEAL_END={pdj:10,dej:14,col:17,din:21};
function defaultPlan(){const days={},t=new Date(),h=t.getHours(),n={pdj:0,dej:0,col:0,din:0};
  for(let i=0;i<7;i++){const d=addDays(iso(t),i),o={};for(const[m]of MEALS){o[m]=i===0&&h>=MEAL_END[m]?'':PLAN_DEF[m][n[m]++%PLAN_DEF[m].length]}days[d]=o}
  return{days}}
function planList(plan){const agg={};let meals=0;const fm={};foods().forEach(f=>fm[f.id]=f);
  for(const d in plan.days)for(const[m]of MEALS){const rid=plan.days[d][m];if(!rid)continue;const r=findRec(rid);if(!r)continue;meals++;
    const k=1/(r.por||1);(r.items||[]).forEach(i=>agg[i.fid]=(agg[i.fid]||0)+i.g*k)}
  const need=buyAgg(agg),store=mcfg().store;let total=0;
  const qty=(f,g)=>{if(f?.u&&f.un){const n=Math.max(1,Math.ceil(g/f.u-0.2));return n+' '+f.un+(n>1&&!/[sx]$|\s/.test(f.un)?'s':'')+(g>=f.u*1.5?' (≈ '+fmtG(g)+')':'')}return fmtG(g)};
  const groups={};for(const fid in need){const f=fm[fid],r=RAYON[fid]||'Épicerie',c=store?costOf(fid,need[fid],store):null;total+=c?.pay||0;(groups[r]=groups[r]||[]).push({id:'g_'+fid,n:(f?.n||fid).replace(/ \((cru|crues|égouttés|égoutté|moyenne)\)/,'')+' : '+qty(f,need[fid]),alt:ALT_F[fid],pack:c?.n?`Prix pour ${c.n} × ${fid==='b_oeuf'?'10 œufs':nf(c.k)+' g'}`:'',fid:store?fid:'',c})}
  return{meals,store,total,groups:RORDER.filter(r=>groups[r]).map(r=>[r,groups[r]])}}
function fmtG(g){if(g>=1000)return(Math.round(g/100)/10).toLocaleString('fr-FR')+' kg';return Math.round(g>=200?g/50*1:g/10)*(g>=200?50:10)+' g'}
let shopMode=null;
function savePlan(P){shopMode='plan';const st=shop(),ck={...st.checked};Object.keys(ck).forEach(k=>{if(k.startsWith('g_'))delete ck[k]});put('shop',{...st,checked:ck});put('plan',P)}
function openPlanner(){
  const P=JSON.parse(JSON.stringify(get('plan')||defaultPlan()));
  // garde 7 jours à partir d'aujourd'hui
  const t=iso(new Date()),days={};for(let i=0;i<7;i++){const d=addDays(t,i);days[d]=P.days[d]||Object.fromEntries(MEALS.map(([m])=>[m,'']))}
  for(const d in P.days)if(d>addDays(t,6))days[d]=P.days[d]; // menu qui commence lundi prochain
  P.days=days;
  const rs=recipes();
  const opts=(m,sel)=>{const pref=m==='pdj'||m==='col'?rs.filter(r=>(r.por||1)<=1):rs;return pref.map(r=>`<option value="${esc(r.id)}"${r.id===sel?' selected':''}>${esc(r.n)}</option>`).join('')};
  const draw=()=>{
    $('panel').innerHTML=`<div class="ph"><h2>Mes repas à la maison</h2><button class="x" data-close aria-label="Fermer">×</button></div>
    <p class="note">Décoche les repas où tu n’es pas chez toi et choisis ce que tu manges. La liste de courses est calculée pour ces repas seulement.</p>
    ${Object.keys(P.days).map(d=>{const o=P.days[d],on=MEALS.some(([m])=>o[m]);return `<div class="card" style="background:var(--s2);padding:12px 14px;margin:8px 0">
      <div class="mh"><h2 style="font-size:16px">${esc(dayLabel(d)==="Aujourd'hui"?"Aujourd'hui":parse(d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'short'}))}</h2><button class="add" data-dall="${d}" style="height:32px;font-size:13px">${on?'Absent':'À la maison'}</button></div>
      ${MEALS.map(([m,lab])=>`<div style="display:grid;grid-template-columns:34px 92px minmax(0,1fr);gap:6px;align-items:center;margin-top:6px">
        <button class="sh" role="checkbox" aria-checked="${!!o[m]}" data-pm="${d}|${m}" aria-label="${esc(lab)}" style="padding:0"><span class="bx">${o[m]?'✓':''}</span></button>
        <span style="font-size:14px;color:${o[m]?'var(--ink)':'var(--mute)'}">${esc(lab)}</span>
        ${o[m]?`<select data-pr="${d}|${m}" style="height:40px;font-size:14px;padding:0 8px">${opts(m,o[m])}</select>`:'<span class="note" style="margin:0">absent</span>'}</div>`).join('')}</div>`}).join('')}
    <button class="btn" id="plSave" style="margin-top:8px">Calculer ma liste</button>
    ${get('plan')?'<button class="btn ghost" id="plDel" style="margin-top:8px">Revenir à la liste type de la semaine</button>':''}`;
  };
  draw();openSheet();
  const def=m=>P.last?.[m]||PLAN_DEF[m][0];
  $('panel').onclick=e=>{const a=e.target.closest('[data-dall]');if(a){const o=P.days[a.dataset.dall],on=MEALS.some(([m])=>o[m]);MEALS.forEach(([m])=>o[m]=on?'':def(m));draw();return}
    const pm=e.target.closest('[data-pm]');if(pm){const[d,m]=pm.dataset.pm.split('|');P.days[d][m]=P.days[d][m]?'':def(m);draw();return}
    if(e.target.id==='plSave'){delete P.last;savePlan(P);closeSheet();renderShop();toast('Liste calculée');return}
    if(e.target.id==='plDel'){shopMode='type';del('plan');closeSheet();renderShop()}};
  $('panel').onchange=e=>{const s=e.target.closest('[data-pr]');if(s){const[d,m]=s.dataset.pr.split('|');P.days[d][m]=s.value;P.last=P.last||{};P.last[m]=s.value}};
}


const shop=()=>({checked:{},added:[],...(get('shop')||{})});
const RI={'Viandes et poissons':['steak','var(--pk)'],'Frais':['oeuf','var(--v)'],'Féculents':['ble','var(--or)'],'Fruits et légumes':['feuille','var(--gr)'],'Épicerie':['sac','var(--bl)'],'Ajouts perso':['plus','var(--bl)'],x:['sac','var(--bl)']};
function renderShop(){
  const st=shop(),plan=get('plan'),mode=plan?(shopMode||'plan'):'type';
  $('shMode').style.display=plan?'inline-flex':'none';$('shMode').querySelectorAll('[data-sm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sm===mode));
  $('plTxt').textContent=plan?'Modifier mes repas à la maison':'Planifier mes repas à la maison';
  const M=menu();$('mnTxt').textContent=M&&storeName(M.cfg.store)?`${storeName(M.cfg.store)}, budget ${nf(M.cfg.budget)} €. Touche pour voir ton menu.`:'Lidl, Carrefour, Leclerc… Choisis ton magasin et ton budget, je trouve les plats.';
  let groups;
  if(mode==='plan'){const L=planList(plan);groups=L.groups;$('shTitle').textContent='Ma liste';
    const ds=Object.keys(plan.days).filter(d=>MEALS.some(([m])=>plan.days[d][m]));
    $('shNote').textContent=`Pour ${L.meals} repas à la maison`+(ds.length?`, du ${parse(ds[0]).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'})} au ${parse(ds[ds.length-1]).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'})}`:'')+'.'+(L.store?` Environ ${eur(L.total)} chez ${storeName(L.store)}, dont ${eur(L.groups.flatMap(g=>g[1]).reduce((t,i)=>t+(st.checked[i.id]&&i.c?i.c.pay:0),0))} déjà cochés. Touche un prix pour le corriger.`:'')+' Vérifie tes placards avant de partir.'}
  else{groups=SHOP.map(([r,its])=>[r,its.slice()]);$('shTitle').textContent='Semaine type';$('shNote').textContent='Quantités pour les 7 jours du plan, repas libre exclu. Fais le batch cooking dès le retour des courses.'}
  if(st.added.length)groups.push(['Ajouts perso',st.added.map(a=>({...a,mine:1}))]);
  const all=groups.flatMap(g=>g[1]),done=all.filter(i=>st.checked[i.id]).length;
  $('shCount').textContent=done+' / '+all.length+' articles';$('shBar').style.width=(all.length?done/all.length*100:0)+'%';
  $('shList').innerHTML=groups.map(([r,its])=>`<div class="card" style="--c:${(RI[r.split(' (')[0]]||RI.x)[1]}"><div class="ch">${ico((RI[r.split(' (')[0]]||RI.x)[0])}<h2>${esc(r)}</h2></div>${its.map(i=>`<div class="shi"><button class="sh" role="checkbox" aria-checked="${!!st.checked[i.id]}" data-sh="${esc(i.id)}"><span class="bx">${st.checked[i.id]?'✓':''}</span><span class="tx">${esc(i.n)}${i.pack?`<small>${esc(i.pack)}</small>`:''}${i.alt?`<small>Ou : ${esc(i.alt)}</small>`:''}</span></button>${i.fid?`<button class="pxb${i.c&&i.c.src!=='estime'?'':' est'}" data-px="${esc(i.fid)}" aria-label="Prix de ${esc(i.n)}">${i.c?(i.c.src==='estime'?'≈ ':'')+eur(i.c.pay):'Prix ?'}</button>`:''}${i.mine?`<button class="x" data-shd="${esc(i.id)}" aria-label="Retirer">×</button>`:''}</div>`).join('')}</div>`).join('');
}
$('shList').onclick=e=>{const px=e.target.closest('[data-px]');if(px)return openPrice(px.dataset.px);const st=shop();const b=e.target.closest('[data-sh]');
  if(b){const id=b.dataset.sh;put('shop',{...st,checked:{...st.checked,[id]:!st.checked[id]}});return}
  const d=e.target.closest('[data-shd]');if(d){const ck={...st.checked};delete ck[d.dataset.shd];put('shop',{...st,checked:ck,added:st.added.filter(a=>a.id!==d.dataset.shd)})}};
$('shForm').onsubmit=e=>{e.preventDefault();const n=$('shNew').value.trim();if(!n)return;const st=shop();put('shop',{...st,added:[...st.added,{id:'a_'+uid(),n}]});$('shNew').value='';toast('Article ajouté')};
$('plOpen').onclick=openPlanner;
$('mnOpen').onclick=()=>go('menus');
$('shMode').onclick=e=>{const b=e.target.closest('[data-sm]');if(b){shopMode=b.dataset.sm;renderShop()}};
$('shReset').onclick=()=>{const st=shop();if(!Object.values(st.checked).some(Boolean))return;put('shop',{...st,checked:{}});toast('Liste remise à zéro')};

/* ---------- Menus selon le magasin et le budget ---------- */
let PX={magasins:{},aliments:{}};
fetch('prix.json').then(r=>r.json()).then(d=>{PX=d;render()}).catch(()=>{});
const eur=n=>(Math.round((n||0)*100)/100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const MCFG={store:'',budget:50,lieu:'non',n:3,meals:['pdj','dej','col','din'],start:0,nb:7};
const menu=()=>get('menu')||null;
const mcfg=()=>({...MCFG,...(menu()?.cfg||{})});
const storeName=s=>PX.magasins[s]?.n||'';
const BUY={b_oeufdur:['b_oeuf',60/55]}; // acheté sous une autre forme : aliment, poids à acheter pour 1 g
/* prix au kilo : corrigé par l'utilisateur, relevé en magasin, sinon estimé avec le niveau de prix du magasin */
function priceOf(fid,store){
  const own=get('px')?.[store]?.[fid];if(own>0)return{kg:own,src:'toi'};
  const a=PX.aliments[fid],m=PX.magasins[store];if(!a||!m)return null;
  if(a.p[store])return{kg:a.p[store],src:'releve'};
  return{kg:a.r*m.i/PX.moy,src:'estime'}}
/* coût d'un besoin en grammes : use = part consommée, pay = prix en caisse (paquets entiers) */
function costOf(fid,g,store){
  const p=priceOf(fid,store);if(!p)return null;const a=PX.aliments[fid]||{},need=g*(a.y||1),use=need*p.kg/1000;
  if(!(a.k>0))return{...p,use,pay:use,n:0,k:a.k||0};
  const n=Math.max(1,Math.ceil(need/a.k-.05));return{...p,use,pay:n*a.k*p.kg/1000,n,k:a.k}}
function buyAgg(agg){const o={};for(const f in agg){const[b,x]=BUY[f]||[f,1];o[b]=(o[b]||0)+agg[f]*x}return o}
function basket(agg,store){let pay=0,use=0,miss=0,rel=0,n=0;
  for(const f in agg){const c=costOf(f,agg[f],store);n++;if(!c){miss++;continue}pay+=c.pay;use+=c.use;if(c.src!=='estime')rel++}
  return{pay,use,miss,rel,n}}
function aggOf(days){const agg={},rs={};recipes().forEach(r=>rs[r.id]=r);
  for(const d in days)for(const[m]of MEALS){const r=rs[days[d][m]];if(r)(r.items||[]).forEach(i=>agg[i.fid]=(agg[i.fid]||0)+i.g/(r.por||1))}
  return buyAgg(agg)}
/* coût d'une portion ; null si le prix d'un ingrédient manque */
function recCost(r,store){let t=0;for(const i of r.items||[]){const[b,x]=BUY[i.fid]||[i.fid,1],c=costOf(b,i.g*x/(r.por||1),store);if(!c)return null;t+=c.use}return t}
const SLOT={};[['pdj','r_plan_bol r_plan_oats r_plan_pancakes r_menu_fbavoine r_menu_porridge r_menu_brouilles'],['col','r_plan_col1 r_plan_col2 r_menu_fbcompote r_menu_tartine r_menu_oeufs r_menu_sandwich']].forEach(([m,ids])=>ids.split(' ').forEach(i=>SLOT[i]=m));
const slotOf=(r,k)=>SLOT[r.id]||(k<380?'col':'main');
const recHas=(r,re)=>(r.items||[]).some(i=>re.test(i.fid));
const SHARE={pdj:.23,dej:.31,col:.13,din:.33};
const SEANCE={2:[1,4],3:[1,3,5],4:[1,2,4,5]};
const mTarget=c=>{const g=goals(),s=c.meals.reduce((t,m)=>t+SHARE[m],0);return{k:g.k*s,p:(c.lieu==='non'?Math.min(g.p,140):g.p)*s,s}};
const isSeance=(c,d)=>c.lieu!=='non'&&(SEANCE[c.n]||[]).includes(parse(d).getDay());
function startDate(c){const t=iso(new Date());if(c.start===2){const dow=(new Date().getDay()+6)%7;return addDays(t,7-dow)}return addDays(t,c.start)}
/* recherche du menu : on part au hasard puis on garde les échanges qui améliorent budget, calories, protéines et variété */
function solveMenu(c,seed){
  let x=(seed*2654435761+1)>>>0;const rnd=()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296};
  const gr=(r,pp)=>{const g=re=>(r.items||[]).reduce((t,i)=>t+(re.test(i.fid)?i.g/pp:0),0);return{char:g(/jambon|lardons|bacon|chorizo|saucisse|merguez|knacki/),rouge:g(/boeuf|steak|entrecote|veau|porc|agneau/)}};
  const fi={},fids=[],pool={pdj:[],col:[],main:[]};
  recipes().forEach(r=>{const t=recTot(r),pp=r.por||1,k=t.k/pp;if(!(k>0)||recCost(r,c.store)==null)return;
    if(recHas(r,/b_whey/))return; // pas de poudre imposée
    const s=slotOf(r,k);if(s==='main'&&k<450||s==='col'&&(k<150||!SLOT[r.id]))return;
    const it=(r.items||[]).map(i=>{const[b,y]=BUY[i.fid]||[i.fid,1];if(!(b in fi)){fi[b]=fids.length;fids.push(b)}return[fi[b],i.g*y/pp]});
    pool[s].push({id:r.id,k,p:t.p/pp,it,batch:pp>1,...gr(r,pp),fish:recHas(r,/saumon|cabillaud|colin|thon|sardines|maquereau|truite|merlu/),cat:recCat(r,foodMap())})});
  const pr=fids.map(f=>{const a=PX.aliments[f]||{},p=priceOf(f,c.store);return[p.kg/1000,a.k>0?a.k:0,a.y||1]});
  const d0=startDate(c),dates=[...Array(c.nb)].map((_,i)=>addDays(d0,i)),slots=[];
  dates.forEach((d,i)=>c.meals.forEach(m=>slots.push({d,i,m,P:pool[m==='pdj'||m==='col'?m:'main']})));
  if(!slots.length||slots.some(s=>!s.P.length))return null;
  const T=mTarget(c),need=new Float64Array(fids.length),K=new Float64Array(c.nb),R=new Float64Array(c.nb);
  const cost=a=>{need.fill(0);for(const r of a)for(const[f,g]of r.it)need[f]+=g;let t=0;
    for(let f=0;f<need.length;f++)if(need[f]){const[p,k,y]=pr[f],n=need[f]*y;t+=k?Math.max(1,Math.ceil(n/k-.05))*k*p:n*p}return t};
  const score=(a,B)=>{const t=cost(a),over=Math.max(0,t/B-1);let s=over*300+(over?15:0)+t/B*4,fish=0,char=0,rouge=0;K.fill(0);R.fill(0);
    const cnt={},dc={};
    a.forEach((r,j)=>{const{i,m}=slots[j];K[i]+=r.k;R[i]+=r.p;char+=r.char;rouge+=r.rouge;cnt[r.id]=(cnt[r.id]||0)+1;
      if(m==='dej'||m==='din'){if(r.fish)fish++;const q=dc[i];if(q){if(q.id===r.id)s+=8;else if(q.cat===r.cat)s+=.8}dc[i]=r;if(m==='din'&&cnt[r.id+'d']>0)s+=5;if(m==='din')cnt[r.id+'d']=1}
      if(m==='col'&&r.p<18&&isSeance(c,slots[j].d))s+=1.5});
    for(const id in cnt){const n=cnt[id],r=a.find(z=>z.id===id);if(!r)continue;if(r.batch&&n<2&&c.nb>2)s+=2;const mx=SLOT[id]?Math.ceil(c.nb/2):3;if(n>mx)s+=(n-mx)*4}
    for(let i=0;i<c.nb;i++){const e=K[i]/T.k-1;s+=e*e*250;const q=Math.max(0,1-R[i]/T.p);s+=q*q*250}
    if(c.nb>4&&(c.meals.includes('dej')||c.meals.includes('din')))s+=Math.max(0,2-fish)*4;
    // repères Santé publique France : 150 g de charcuterie et 500 g de viande rouge par semaine au plus
    return s+Math.max(0,char-160)/80*5+Math.max(0,rouge-500)/100*3};
  const run=(B,steps)=>{let a=slots.map(s=>s.P[Math.floor(rnd()*s.P.length)]),s=score(a,B),best=a.slice(),bs=s;
    for(let n=0;n<steps;n++){const j=Math.floor(rnd()*slots.length),b=a.slice();
      if(rnd()<.25){const q=Math.floor(rnd()*slots.length);if(slots[q].P!==slots[j].P)continue;b[j]=a[q];b[q]=a[j]}else b[j]=slots[j].P[Math.floor(rnd()*slots[j].P.length)];
      const v=score(b,B),temp=6*(1-n/steps)+.05;if(v<s||rnd()<Math.exp((s-v)/temp)){a=b;s=v;if(s<bs){bs=s;best=a.slice()}}}
    return{a:best,s:bs}};
  let r=run(c.budget,22000);
  for(let n=1;n<5&&(n<2||cost(r.a)>c.budget);n++){const o=run(c.budget,22000);if(o.s<r.s)r=o} // au-dessus du budget : on insiste
  const days={};slots.forEach((s,j)=>{(days[s.d]=days[s.d]||Object.fromEntries(MEALS.map(([m])=>[m,''])))[s.m]=r.a[j].id});
  return days}

let mEdit=null,mTab='sem',mStep=0;
const STORES=['leclerc','carrefour','market','inter','u','auchan','lidl','aldi','monoprix','franprix','autre'];
const toStep=n=>{mStep=n;renderMenus();$('scroller').scrollTop=0};
const setCfg=o=>{mEdit={...mEdit,...o};renderMenus()};
function findMenus(seed){const c={...(mEdit||mcfg())},days=solveMenu(c,seed);
  if(!days){toast('Aucun plat ne correspond');renderMenus();return}
  mEdit=null;mTab='sem';put('menu',{cfg:c,days,seed,at:Date.now()});$('scroller').scrollTop=0}
const chips=(k,opts,sel,lab)=>`<div class="chips" role="group" aria-label="${lab}">${opts.map(([v,l])=>`<button data-mk="${k}" data-mv="${esc(v)}" aria-pressed="${Array.isArray(sel)?sel.includes(v):sel===v}">${esc(l)}</button>`).join('')}</div>`;
const REPAS=[['din'],['dej','din'],['pdj','dej','din'],['pdj','dej','col','din']],REPAS_L=['Le dîner','Déjeuner et dîner','Les 3 repas','3 repas et collation'];
/* questions posées une par une */
function menuForm(){const c=mEdit,last=mStep===3,ok=[c.store,true,c.meals.length,true][mStep];
  const step=[
  ()=>`<h2 class="mq">Où fais-tu tes courses ?</h2><p class="note">Ta liste et tes prix suivent ce magasin.</p>
    <div class="mgrid">${STORES.filter(k=>PX.magasins[k]).map(k=>`<button data-mk="store" data-mv="${k}" aria-pressed="${c.store===k}">${esc(storeName(k))}</button>`).join('')}</div>`,
  ()=>`<h2 class="mq">Où t’entraînes-tu ?</h2><p class="note">${c.lieu==='non'?`Le menu vise ${nf(mTarget({...c,meals:MCFG.meals}).p)} g de protéines par jour tant que tu n’as pas repris.`:`Le menu vise tes ${nf(goals().p)} g de protéines par jour, avec une collation protéinée les jours de séance.`}</p>
    <div class="mlist">${[['non','Pas encore repris','lune'],['salle','Basic-Fit','haltere'],['maison','À la maison','maison'],['ext','Dehors','marche']].map(([v,l,i])=>`<button data-mk="lieu" data-mv="${v}" aria-pressed="${c.lieu===v}">${ico(i)}<b>${l}</b></button>`).join('')}</div>
    ${c.lieu==='non'?'':`<div class="card"><h2>Séances par semaine</h2>${chips('n',[[2,'2'],[3,'3'],[4,'4']],c.n,'Séances par semaine')}</div>`}`,
  ()=>`<h2 class="mq">Combien de repas ?</h2><p class="note">Le reste, tu gères comme tu veux.</p>
    <div class="mlist">${REPAS.map((r,i)=>`<button data-rep="${i}" aria-pressed="${r.join()===c.meals.join()}"><span class="num">${r.length*c.nb}</span><b>${REPAS_L[i]}</b></button>`).join('')}</div>
    <div class="card"><h2>Ou choisis tes repas</h2>${chips('meals',MEALS,c.meals,'Repas à prévoir')}</div>
    <div class="card"><h2>Nombre de jours</h2>${chips('nb',[2,3,4,5,6,7].map(n=>[n,String(n)]),c.nb,'Nombre de jours')}
      <h2 style="margin-top:16px">À partir de</h2>${chips('start',[[0,'Aujourd’hui'],[1,'Demain'],[2,'Lundi']],c.start,'Premier jour')}</div>`,
  ()=>`<h2 class="mq">Quel est ton budget ?</h2><p class="note">Pour ${c.meals.length*c.nb} repas chez ${esc(c.store==='autre'?'ton magasin':storeName(c.store))}.</p>
    <div class="card"><div class="bud"><button class="rd" data-bud="-5" aria-label="Baisser le budget de 5 €">${ico('moins','','b')}</button><div class="num">${nf(c.budget)} <small>€</small></div><button class="rd" data-bud="5" aria-label="Augmenter le budget de 5 €">${ico('plus','','b')}</button></div>
    ${chips('budget',[[30,'30 €'],[40,'40 €'],[50,'50 €'],[60,'60 €'],[80,'80 €']],c.budget,'Budget')}</div>`][mStep]();
  return `<div class="mprog"><b>${mStep+1} / 4</b><div class="segs" aria-hidden="true">${[0,1,2,3].map(i=>`<i${i<=mStep?' class="on"':''}></i>`).join('')}</div></div>${step}
  <button class="btn" ${last?'data-go':'data-next'}${ok?'':' disabled'} style="margin-top:12px">${last?'Trouver mes menus':ok?'Continuer':mStep?'Choisis au moins un repas':'Choisis ton magasin'}</button>
  ${menu()?'<button class="btn ghost" data-cancel style="margin-top:8px;background:var(--s1)">Garder mon menu actuel</button>':''}`}
const recMac=r=>{const t=recTot(r),p=r.por||1;return{k:t.k/p,p:t.p/p,c:t.c/p,f:t.f/p}};
const macLine=t=>`${nf(t.k)} kcal · P ${nf(t.p)} · G ${nf(t.c)} · L ${nf(t.f)}`;
function menuLine(r,store,attr,lab,extra){const c=recCat(r,foodMap()),t=recMac(r),e=recCost(r,store);
  return `<button class="it mrow" ${attr}>${ico(recIco(r,c),CATS[c][2])}<span class="nm">${lab?`<small>${esc(lab)}</small>`:''}<b>${esc(r.n)}</b><small>${macLine(t)}${extra||''}</small></span><span class="kc">${e==null?'?':eur(e)}</span></button>`}
function menuResult(){const M=menu(),c=M.cfg,b=basket(aggOf(M.days),c.store),ds=Object.keys(M.days),T=mTarget(c),over=b.pay>c.budget+.005;
  let k=0,p=0;ds.forEach(d=>MEALS.forEach(([m])=>{const r=findRec(M.days[d][m]);if(r){const t=recMac(r);k+=t.k;p+=t.p}}));k/=ds.length;p/=ds.length;
  const part=T.s<.99;
  const head=`<div class="tile col hero" style="--c:${over?'var(--or)':'var(--gr)'}"><div class="top"><div>${esc(storeName(c.store))}, ${ds.length} jours<div class="num">≈ ${eur(b.pay)}</div>${over?`${eur(b.pay-c.budget)} au-dessus de ton budget de ${nf(c.budget)} €`:`pour un budget de ${nf(c.budget)} €`}</div>${ico('panier')}</div>
    <div class="fill"><i style="width:${Math.min(100,b.pay/c.budget*100)}%"></i></div>
    <div class="macs"><div>${ico('flamme')}<span><b>${nf(k)}<small> / ${nf(T.k)}</small></b>kcal par jour</span></div><div>${ico('pilon')}<span><b>${nf(p)}<small> / ${nf(T.p)} g</small></b>Protéines</span></div><div>${ico('assiette')}<span><b>${eur(b.use/ds.length)}</b>par jour</span></div></div></div>
    ${over?`<p class="note">C’est le moins cher que j’ai trouvé en gardant assez de protéines et de calories. Augmente le budget, enlève des jours, ou change de magasin.</p>`:''}
    ${part?'<p class="note">Objectifs ramenés aux repas que tu as choisis.</p>':''}
    <button class="btn" data-use>${ico('panier')}Utiliser ce menu et faire ma liste</button>
    <div class="two"><button class="btn ghost" data-again style="background:var(--s1)">Autre menu</button><button class="btn ghost" data-edit style="background:var(--s1)">Modifier</button></div>
    <div class="seg full" style="margin:6px 0 10px"><button data-mt="sem" aria-pressed="${mTab==='sem'}">Mon menu</button><button data-mt="plats" aria-pressed="${mTab==='plats'}">Tous les plats</button></div>`;
  if(mTab==='plats'){const g={pdj:[],main:[],col:[]};recipes().forEach(r=>{const t=recMac(r);if(t.k>0)g[slotOf(r,t.k)].push([r,recCost(r,c.store)])});
    return head+[['pdj','Petits-déjeuners'],['main','Déjeuners et dîners'],['col','Collations et à-côtés']].map(([s,l])=>`<div class="card"><h2>${l}</h2>${g[s].sort((a,b)=>(a[1]??99)-(b[1]??99)).map(([r])=>menuLine(r,c.store,`data-mr="${esc(r.id)}"`,'',r.por>1?` · pour ${r.por}`:'')).join('')}</div>`).join('')+'<p class="note">Prix d’une portion, du moins cher au plus cher.</p>'}
  const autres=STORES.filter(s=>s!=='autre'||c.store===s).map(s=>[s,basket(aggOf(M.days),s).pay]).sort((a,b)=>a[1]-b[1]);
  return head+ds.map(d=>`<div class="card"><div class="mh"><h2>${esc(parse(d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,x=>x.toUpperCase()))}</h2>${isSeance(c,d)?'<span class="tag" style="background:var(--gr)">Séance</span>':''}</div>${MEALS.map(([m,l])=>{const r=findRec(M.days[d][m]);return r?menuLine(r,c.store,`data-mr="${esc(r.id)}" data-md="${d}|${m}"`,l):''}).join('')}</div>`).join('')+
    `<div class="card"><h2>Ce menu dans les autres magasins</h2>${autres.map(([s,v])=>`<div class="cmp"${s===c.store?' aria-current="true"':''}><span>${esc(storeName(s))}</span><b>≈ ${eur(v)}</b></div>`).join('')}</div>
    <p class="note">Le total compte des paquets entiers : ce qui reste sert la semaine suivante. L’huile, la moutarde et la sauce soja sont comptées à l’usage. ${c.store==='autre'?'Pour un autre magasin, tous les prix sont estimés au niveau d’un hypermarché moyen (relevés Open Prices, ODbL).':`${b.rel} prix sur ${b.n} ont été relevés chez ${esc(storeName(c.store))} en 2026 (Open Prices, ODbL), les autres sont estimés.`} Touche un prix dans ta liste de courses pour le corriger.</p>`}
function renderMenus(){
  if(!Object.keys(PX.magasins).length){$('mnBody').innerHTML='<p class="empty">Chargement des prix…</p>';return}
  if(!menu()&&!mEdit)mEdit=mcfg();
  $('mnBody').innerHTML=mEdit?menuForm():menuResult()}
$('mnBody').onclick=e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-mk]')){const k=b.dataset.mk,v=b.dataset.mv;
    if(k==='meals'){const h=mEdit.meals;setCfg({meals:MEALS.map(x=>x[0]).filter(m=>m===v?!h.includes(m):h.includes(m))})}
    else setCfg({[k]:k==='store'||k==='lieu'?v:+v});if(k==='store')toStep(1);return}
  if(b=q('[data-rep]'))return setCfg({meals:REPAS[+b.dataset.rep].slice()});
  if(q('[data-next]'))return toStep(mStep+1);
  if(b=q('[data-bud]'))return setCfg({budget:Math.max(10,mEdit.budget+ +b.dataset.bud)});
  if(b=q('[data-go],[data-again]')){b.disabled=true;b.textContent='Je cherche…';setTimeout(()=>findMenus((menu()?.seed||0)+1),40);return}
  if(q('[data-edit]')){mEdit=mcfg();toStep(0);return}
  if(q('[data-cancel]')){mEdit=null;renderMenus();return}
  if(b=q('[data-mt]')){mTab=b.dataset.mt;renderMenus();return}
  if(q('[data-use]')){savePlan({days:JSON.parse(JSON.stringify(menu().days))});go('courses');toast('Liste de courses prête');return}
  if(b=q('[data-mr]'))openDish(b.dataset.mr,b.dataset.md)};
$('mnBack').onclick=()=>mEdit&&mStep?toStep(mStep-1):history.length>1&&history.state?.v==='menus'&&history.state.in?history.back():go('courses');
/* fiche d'un plat : macros, prix par ingrédient, préparation, remplacement */
function openDish(id,at){const r=findRec(id);if(!r)return;const s=mcfg().store,t=recMac(r),e=recCost(r,s),fm=foodMap(),pp=r.por||1;
  let alt='';if(at){const m=at.split('|')[1],k=m==='pdj'||m==='col'?m:'main';
    alt=`<h2 style="font-size:17px;margin:18px 0 2px">Remplacer par</h2>${recipes().filter(x=>x.id!==id&&slotOf(x,recMac(x).k)===k).map(x=>[x,recCost(x,s)]).sort((a,b)=>(a[1]??99)-(b[1]??99)).map(([x])=>menuLine(x,s,`data-swap="${esc(x.id)}"`)).join('')}`}
  $('panel').innerHTML=`<div id="dish"><div class="ph"><h2>${esc(r.n)}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
    <div class="prev"><div><b>${nf(t.k)}</b><small>kcal</small></div><div><b>${nf(t.p)}</b><small>prot. g</small></div><div><b>${nf(t.c)}</b><small>gluc. g</small></div><div><b>${nf(t.f)}</b><small>lip. g</small></div></div>
    <div class="mh"><h2 style="font-size:17px">Pour 1 portion</h2><b>${e==null?'Prix incomplet':'≈ '+eur(e)}</b></div>
    <ul>${(r.items||[]).map(i=>{const[b,y]=BUY[i.fid]||[i.fid,1],c=costOf(b,i.g*y/pp,s);return `<li class="cmp"><span>${esc(fm[i.fid]?.n||'Ingrédient')} : ${nf(i.g/pp)} g</span><span>${c?eur(c.use):'?'}</span></li>`}).join('')}</ul>
    ${r.how?`<h2 style="font-size:17px;margin:14px 0 2px">Préparation${pp>1?` (pour ${pp} portions)`:''}</h2><p style="margin:4px 0;font-size:15px">${esc(r.how)}</p>`:''}${alt}</div>`;
  $('dish').onclick=ev=>{const b=ev.target.closest('[data-swap]');if(!b)return;const M=JSON.parse(JSON.stringify(menu())),[d,m]=at.split('|');M.days[d][m]=b.dataset.swap;closeSheet();put('menu',M);toast('Plat remplacé')};
  openSheet();$('panel').scrollTop=0}
/* corriger un prix vu en rayon */
function openPrice(fid){const s=mcfg().store,f=foodMap()[fid],p=priceOf(fid,s),U=fid==='b_oeuf'?.06:1,src={toi:'Prix que tu as noté.',releve:'Prix relevé en magasin en 2026.',estime:'Prix estimé, à vérifier en rayon.'};
  $('panel').innerHTML=`<div class="ph"><h2>${esc(f?.n||'Article')}</h2><button class="x" data-close aria-label="Fermer">×</button></div>
    <p class="note">${p?src[p.src]:'Pas de prix pour cet article.'} Recopie le prix ${U<1?'d’un œuf':'au kilo'} écrit sur l’étiquette du rayon chez ${esc(storeName(s))}.</p>
    <label for="pxkg">Prix ${U<1?'d’un œuf':'au kilo'} (€)</label><input id="pxkg" inputmode="decimal" value="${p?String(Math.round(p.kg*U*100)/100).replace('.',','):''}">
    <button class="btn" id="pxok" style="margin-top:12px">Enregistrer</button>${p?.src==='toi'?'<button class="btn ghost" id="pxdel" style="margin-top:8px">Revenir au prix de l’appli</button>':''}`;
  const save=v=>{const all=JSON.parse(JSON.stringify(get('px')||{}));all[s]=all[s]||{};if(v)all[s][fid]=v;else delete all[s][fid];closeSheet();put('px',all);toast('Prix mis à jour')};
  $('pxok').onclick=()=>{const v=parseFloat($('pxkg').value.replace(',','.'));if(!(v>0)){$('pxkg').focus();toast('Entre un prix');return}save(v/U)};
  if($('pxdel'))$('pxdel').onclick=()=>save(0);openSheet()}

/* ---------- feuille modale ---------- */
let lastFocus=null;
function openSheet(){openLayer();lastFocus=document.activeElement;$('sheet').classList.add('on');document.body.style.overflow='hidden';setTimeout(()=>$('panel').querySelector('input,select,button')?.focus(),30)}
function closeSheet(fromPop){$('sheet').classList.remove('on');document.body.style.overflow='';pick=null;lastFocus?.focus?.();if(!fromPop)closeLayer()}
/* geste retour de l'iPhone : ferme la fenêtre ouverte, sinon revient à l'onglet précédent */
let skipPop=false;
function openLayer(){if(!history.state?.layer)history.pushState({layer:1,v:view},'')}
function closeLayer(){if(!$('sheet').classList.contains('on')&&!$('scanSheet').classList.contains('on')&&history.state?.layer){skipPop=true;history.back()}}
addEventListener('popstate',e=>{if(skipPop){skipPop=false;return}
  const sc=$('scanSheet').classList.contains('on'),sh=$('sheet').classList.contains('on');
  if(sc||sh){if(sc)stopScan(true);if(sh)closeSheet(true);return}
  go(e.state?.v||(location.hash.slice(1))||'jour',true)});
$('sheet').onclick=e=>{if(e.target.id==='sheet'||e.target.closest('[data-close]'))closeSheet()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sheet').classList.contains('on'))closeSheet()});

/* ---------- évènements ---------- */
document.querySelector('nav.tabs').onclick=e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v)};
$('dprev').onclick=()=>{cur=addDays(cur,-1);render()};
$('dnext').onclick=()=>{cur=addDays(cur,1);render()};
$('meals').onclick=e=>{const a=e.target.closest('[data-add]');if(a)return openAdd(a.dataset.add);
  const b=e.target.closest('[data-meal]');if(b){const m=b.dataset.meal;day(cur).entries.some(x=>x.m===m)?openMeal(m):openAdd(m)}};
$('copyY').onclick=()=>{const y=day(addDays(cur,-1));put('d_'+cur,{...day(cur),entries:y.entries.map(e=>({...e,id:uid(),at:Date.now()}))});toast('Repas d’hier repris')};
$('fq').oninput=renderFoods;
$('newFood').onclick=()=>editFood(null);
$('flist').onclick=e=>{if(e.target.closest('[data-cqtout]')){fTout=true;fMaj();return}
  if(e.target.closest('[data-offplus]')){offCharger(offQ($('fq').value),fMaj);return}
  const b=e.target.closest('[data-ef]');if(b)editFood(b.dataset.ef)};
$('newRec').onclick=()=>editRec(null);
$('rlist').onclick=e=>{const b=e.target.closest('[data-er]');if(b)editRec(b.dataset.er)};
$('mform').onsubmit=e=>{e.preventDefault();const d=$('mdate').value||iso(new Date());
  const w=parseFloat(String($('mw').value).replace(',','.')),t=parseFloat(String($('mt').value).replace(',','.'));
  if(!(w>0)&&!(t>0)){$('mw').focus();toast('Entre ton poids ou ton tour de taille');return}
  const old=get('m_'+d)||{};put('m_'+d,{...old,...(w>0?{w}:{}),...(t>0?{t}:{})});$('mw').value='';$('mt').value='';toast('Mesure enregistrée')};
$('mlist').onclick=e=>{const b=e.target.closest('[data-dm]');if(b)del('m_'+b.dataset.dm)};
$('gform').onsubmit=e=>{e.preventDefault();const o={};for(const k of['k','p','c','f','w','st'])o[k]=Math.max(0,parseFloat($('g'+k).value)||DEFGOAL[k]);put('cfg',o);toast('Objectifs enregistrés')};
$('sw').onclick=()=>{metric='w';drawChart()};$('st').onclick=()=>{metric='t';drawChart()};
const ro=new ResizeObserver(()=>{if(view==='suivi')drawChart()});ro.observe($('chart'));

/* position du menu : en bas en mode écran d'accueil, en haut ailleurs */
{const NK='ezko-nav';let pref='bottom';try{pref=localStorage.getItem(NK)||'bottom'}catch(e){}if(pref==='auto')pref='bottom';
 const apply=()=>{const bottom=pref!=='top';document.documentElement.classList.toggle('app',bottom);
   document.querySelectorAll('#navseg [data-nav]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.nav===pref))};
 $('navseg').onclick=e=>{const b=e.target.closest('[data-nav]');if(!b)return;pref=b.dataset.nav;try{localStorage.setItem(NK,pref)}catch(e){}apply()};
 apply();
 const H=document.documentElement,isField=el=>el?.matches?.('input:not([type=file]),textarea,select');
 addEventListener('focusin',e=>{if(isField(e.target))H.classList.add('kb')});
 addEventListener('focusout',()=>setTimeout(()=>{if(!isField(document.activeElement)){H.classList.remove('kb');if(H.classList.contains('app'))scrollTo(0,0)}},80));}

function render(){if(view==='jour')renderDay();else if(view==='aliments')renderFoods();else if(view==='recettes')renderRecs();else if(view==='courses')renderShop();else if(view==='menus')renderMenus();else if(view==='sport')renderSport();else renderSuivi()}

const hot=null;
hot?.snapshot?.(()=>({view,cur,metric}));
const start=()=>{const h=location.hash.slice(1),v=['jour','aliments','recettes','courses','menus','sport','suivi'].includes(h)?h:'jour';history.replaceState({v},'','#'+v);go(v,true)};
start();
if(neuf)toast('Tes données sont chiffrées');
})();
