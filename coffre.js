/* Coffre : verrou à l'ouverture et chiffrement des données.
   Une clé aléatoire (AES-256-GCM) chiffre les données. Elle n'est jamais enregistrée telle quelle, seulement
   « emballée » par une clé tirée du mot de passe (PBKDF2), et en option par une clé tirée de Face ID (WebAuthn PRF).
   Mot de passe oublié = données irrécupérables : il n'y a volontairement aucune porte de secours. */
const Coffre=(()=>{
const VK='ezko-coffre-v1',CLAIR='ezko-nutri-v1',EK='ezko-essais',IT=600000;
const $=i=>document.getElementById(i),te=new TextEncoder(),td=new TextDecoder();
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const b64=u=>{u=new Uint8Array(u);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let K=null,marque='';       // clé des données, en mémoire tant que l'appli est ouverte ; marque = coffre auquel elle correspond
const lire=()=>{const t=localStorage.getItem(VK);return t?JSON.parse(t):null};
const ecrire=r=>localStorage.setItem(VK,JSON.stringify(r));

/* ---------- chiffrement ---------- */
const aes=(raw,extr)=>crypto.subtle.importKey('raw',raw,'AES-GCM',!!extr,['encrypt','decrypt']);
async function chiffrer(key,bytes,usage){const iv=rnd(12);
  return{iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(usage)},key,bytes))}}
const dechiffrer=(key,o,usage)=>crypto.subtle.decrypt({name:'AES-GCM',iv:un64(o.iv),additionalData:te.encode(usage)},key,un64(o.ct));
async function cleMdp(mdp,salt,it){
  const m=await crypto.subtle.importKey('raw',te.encode(mdp.normalize('NFKC')),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un64(salt),iterations:it},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function cleFace(prf){const m=await crypto.subtle.importKey('raw',prf,'HKDF',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:te.encode('ezko-face')},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const ouvrirMdp=async(r,mdp)=>aes(await dechiffrer(await cleMdp(mdp,r.salt,r.it),r.code,'code'),true);
const lireDonnees=async(r,key)=>JSON.parse(td.decode(await dechiffrer(key,r.data,'data')));
async function nouveau(mdp,data){const raw=rnd(32),key=await aes(raw,true),salt=b64(rnd(16));
  return{key,r:{v:1,salt,it:IT,code:await chiffrer(await cleMdp(mdp,salt,IT),raw,'code'),data:await chiffrer(key,te.encode(JSON.stringify(data)),'data')}}}
// n'écrit le nouveau coffre qu'après l'avoir relu et rouvert avec le mot de passe
async function installer(mdp,data){const{key,r}=await nouveau(mdp,data),avant=localStorage.getItem(VK);
  try{ecrire(r);const relu=lire(),d=await lireDonnees(relu,await ouvrirMdp(relu,mdp));
    if(JSON.stringify(d)!==JSON.stringify(data))throw new Error('relecture')}
  catch(e){if(avant)localStorage.setItem(VK,avant);else localStorage.removeItem(VK);throw e}
  K=key;marque=r.code.ct}

/* ---------- enregistrement : une écriture à la fois, toujours l'état le plus récent ---------- */
let src=null,enCours=null,sale=false,enPause=false;
function enregistrer(getData,surErreur){src=getData;sale=true;if(!enPause)enCours=enCours||boucle(surErreur).finally(()=>{enCours=null;if(sale)enregistrer(src,surErreur)});return enCours}
async function boucle(surErreur){while(sale){sale=false;
  try{const data=await chiffrer(K,te.encode(JSON.stringify(src())),'data'),r=lire();if(r?.code.ct!==marque)throw new Error('coffre changé ailleurs'); // jamais d'écriture avec une clé périmée
    r.data=data;ecrire(r)}
  catch(e){surErreur?.(e);return}}}
const vider=async()=>{while(enCours)await enCours};

/* ---------- mot de passe ---------- */
function faible(m){
  if(m.length<8)return'8 caractères minimum.';
  if(/^\d+$/.test(m)&&m.length<12)return'Que des chiffres, c’est trop facile à deviner. Ajoute des lettres.';
  if(new Set(m.toLowerCase()).size<5||/^(mot ?de ?passe|password|azerty|qwerty|nutrition|ezko)[\d\W]*$/i.test(m))return'Trop facile à deviner. Essaie trois mots qui n’ont rien à voir entre eux.';
  return''}
const CHAMP=(id,lab,ac)=>`<label for="${id}">${lab}</label><input id="${id}" type="password" autocomplete="${ac}" autocapitalize="none" autocorrect="off" spellcheck="false" required>`;
const USER='<input class="vh" type="text" name="username" autocomplete="username" value="Ma nutrition" readonly tabindex="-1" aria-hidden="true">';
const NOUVEAU=`${CHAMP('vn1','Nouveau mot de passe','new-password')}<div style="height:10px"></div>${CHAMP('vn2','Le même, une deuxième fois','new-password')}
  <p class="note">8 caractères minimum. Le plus simple : trois mots sans rapport entre eux.</p>
  <button class="lien" type="button" id="vvoir" aria-pressed="false">Afficher ce que je tape</button>`;
function brancherVoir(){$('vvoir').onclick=()=>{const on=$('vn1').type==='password';['vn1','vn2'].forEach(i=>$(i).type=on?'text':'password');$('vvoir').setAttribute('aria-pressed',on);$('vvoir').textContent=on?'Masquer':'Afficher ce que je tape'}}
const lireNouveau=()=>{const a=$('vn1').value,b=$('vn2').value,f=faible(a);return f?{err:f}:a.normalize('NFKC')!==b.normalize('NFKC')?{err:'Les deux mots de passe sont différents.'}:{mdp:a}};

// gestionnaire de mots de passe (Bitwarden…) : coller remplit tous les champs indiqués
const COLLER='<button class="add" type="button" id="vcoller">Coller le mot de passe</button>';
const brancherColler=(ids,dire)=>{$('vcoller').onclick=async()=>{
  try{const t=(await navigator.clipboard.readText()).replace(/[\r\n]+$/,'');if(!t){dire('Rien à coller : copie d’abord le mot de passe.');return}
    ids.forEach(i=>$(i).value=t);dire('Mot de passe collé.');$('vcoller').textContent='Collé ✓'}
  catch(e){dire('Touche « Coller » dans la bulle de l’iPhone, ou garde le doigt appuyé sur le champ.')}}};
const BITW=ouvert=>`<details class="vbw"${ouvert?' open':''}><summary>Créer le mot de passe avec Bitwarden</summary><ol>
  <li>Copie l’adresse de l’appli.<br><button class="add" type="button" id="vurl">Copier l’adresse</button></li>
  <li>Dans Bitwarden, touche +, puis Identifiant. Nom : Ma nutrition. Colle l’adresse dans le champ du site web.</li>
  <li>Génère le mot de passe, <b>enregistre</b>, puis copie-le.</li>
  <li>Reviens ici.<br>${COLLER}</li></ol></details>`;
function brancherBitw(dire){brancherColler(['vn1','vn2'],dire);$('vurl').onclick=async()=>{const u=location.origin+location.pathname;
  try{await navigator.clipboard.writeText(u);dire('');$('vurl').textContent='Adresse copiée ✓'}catch(e){dire('Adresse : '+u)}}}

/* ---------- Face ID (WebAuthn PRF) ---------- */
const faceDispo=async()=>{try{return!!window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch(e){return false}};
async function prfFace(id,salt){
  const c=await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:un64(id),transports:['internal']}],userVerification:'required',timeout:60000,extensions:{prf:{eval:{first:un64(salt)}}}}});
  const p=c.getClientExtensionResults().prf?.results?.first;if(!p){const e=new Error('prf');e.name='SansPRF';throw e}return p}
let faceEnAttente=null;
// deux temps : créer la clé d'accès, puis la relire (l'iPhone peut réclamer un deuxième appui)
async function activerFace(){
  if(!faceEnAttente){
    const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Ma nutrition'},user:{id:te.encode('ezko-nutri'),name:'Ma nutrition',displayName:'Ma nutrition'},
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'required',userVerification:'required'},timeout:60000,extensions:{prf:{}}}});
    if(c.getClientExtensionResults().prf?.enabled===false){const e=new Error('prf');e.name='SansPRF';throw e}
    faceEnAttente={id:b64(c.rawId),salt:b64(rnd(32))}}
  const f=faceEnAttente,cle=await cleFace(await prfFace(f.id,f.salt));
  const w=await chiffrer(cle,await crypto.subtle.exportKey('raw',K),'face'),r=lire();
  r.face={...f,...w};ecrire(r);faceEnAttente=null}
const desactiverFace=()=>{const r=lire();delete r.face;ecrire(r)};
const faceActive=()=>!!lire()?.face;

/* ---------- écran de verrouillage ---------- */
const TETE=(t,p)=>`<svg class="i vic" aria-hidden="true"><use href="#i-cadenas"/></svg><h1>${t}</h1><p class="vp">${p}</p>`;
const msg=t=>{$('vmsg').textContent=t};
const attente=()=>{let e={};try{e=JSON.parse(localStorage.getItem(EK)||'{}')||{}}catch(x){}const n=e.n||0;
  return{n,s:n<5?0:Math.min(300,Math.max(0,Math.ceil((e.t+Math.min(300,30*2**(n-5))*1000-Date.now())/1000)))}};
const occupe=(b,on,t)=>{b.disabled=on;if(t)b.textContent=t};

function ecranCreation(clair,fini){
  $('verrou').innerHTML=`<div class="vb">${TETE('Protège ton appli',clair?'Choisis un mot de passe. Il va chiffrer tes repas, ton poids et tes séances déjà enregistrés. Rien n’est effacé.':'Choisis un mot de passe. Il chiffrera tout ce que tu notes ici.')}
   ${BITW(true)}<form id="vform">${USER}${NOUVEAU}
   <p class="vwarn"><b>Enregistre-le dans Bitwarden avant de continuer.</b> Si tu l’oublies, personne ne pourra récupérer tes données, même pas moi.</p>
   <p class="vmsg" id="vmsg" role="alert"></p><button class="btn" id="vok">Chiffrer mes données</button></form></div>`;
  brancherVoir();brancherBitw(msg);
  $('vform').onsubmit=async e=>{e.preventDefault();const n=lireNouveau();if(n.err){msg(n.err);return}
    msg('');occupe($('vok'),true,'Chiffrement…');
    try{const data=clair||{};await installer(n.mdp,data);localStorage.removeItem(CLAIR);localStorage.removeItem(EK);fini(data,true)}
    catch(x){msg('Le chiffrement n’a pas abouti. Tes données sont intactes, réessaie.');occupe($('vok'),false,'Chiffrer mes données')}}}

function ecranOuverture(fini){
  const r=lire();
  $('verrou').innerHTML=`<div class="vb">${TETE('Ma nutrition','Tes données sont chiffrées sur cet iPhone.')}
   ${r.face?'<button class="btn" id="vface" type="button">Ouvrir avec Face ID</button><p class="vou">ou</p>':''}
   <form id="vform">${USER}${CHAMP('vmdp','Mot de passe','current-password')}
   <p class="vmsg" id="vmsg" role="alert"></p><button class="btn${r.face?' ghost':''}" id="vok">Ouvrir</button></form>
   <div style="margin-top:12px">${COLLER}</div>
   <button class="lien" type="button" id="voubli">Mot de passe oublié ?</button><div id="vperdu"></div></div>`;
  const entrer=async key=>{const r=lire(),d=await lireDonnees(r,key);K=key;marque=r.code.ct;localStorage.removeItem(EK);
    // reste d'une ancienne version : on récupère ce qui manque, puis on efface la copie en clair
    const vieux=litClair();let ajout=false;if(vieux)for(const k in vieux)if(!Object.hasOwn(d,k)){d[k]=vieux[k];ajout=true}
    if(ajout){let ko;await enregistrer(()=>d,x=>ko=x);if(!ko)localStorage.removeItem(CLAIR)}else localStorage.removeItem(CLAIR);
    fini(d,false)};
  brancherColler(['vmdp'],msg);
  $('vform').onsubmit=async e=>{e.preventDefault();const a=attente();if(a.s){msg(`Trop d’essais. Réessaie dans ${a.s} s.`);return}
    msg('');occupe($('vok'),true,'Ouverture…');let key;
    try{key=await ouvrirMdp(lire(),$('vmdp').value)}
    catch(x){localStorage.setItem(EK,JSON.stringify({n:a.n+1,t:Date.now()}));const s=attente().s;msg(s?`Mot de passe incorrect. Trop d’essais, attends ${s} s.`:'Mot de passe incorrect.');$('vmdp').select()}
    if(key)try{await entrer(key);return}catch(x){msg('Mot de passe correct, mais les données sont illisibles. Ne supprime rien et préviens Claude.')}
    occupe($('vok'),false,'Ouvrir')};
  if(r.face)$('vface').onclick=async()=>{msg('');$('vface').disabled=true;
    try{const f=lire().face,cle=await cleFace(await prfFace(f.id,f.salt));await entrer(await aes(await dechiffrer(cle,f,'face'),true));return}
    catch(x){msg(x.name==='NotAllowedError'||x.name==='AbortError'?'Face ID annulé. Réessaie ou tape ton mot de passe.':'Face ID n’a pas pu ouvrir l’appli. Tape ton mot de passe, puis réactive Face ID dans Suivi.')}
    $('vface').disabled=false};
  $('voubli').onclick=()=>{$('vperdu').innerHTML=`<div class="card"><p class="note" style="margin-top:0">Regarde d’abord dans Bitwarden. Sans lui, ces données restent illisibles. Tu peux repartir de zéro, puis restaurer une sauvegarde dont tu connais le mot de passe, ou une ancienne sauvegarde sans mot de passe.</p>
     <label for="veff">Tape EFFACER pour tout supprimer de cet iPhone</label><input id="veff" autocomplete="off" autocapitalize="characters"><button class="btn ghost" type="button" id="veffok" disabled style="margin-top:10px">Repartir de zéro</button></div>`;
    $('veff').oninput=()=>{$('veffok').disabled=$('veff').value.trim()!=='EFFACER'};
    $('veffok').onclick=()=>{[VK,CLAIR,EK].forEach(k=>localStorage.removeItem(k));location.reload()};$('veff').scrollIntoView({block:'center'})}}

const litClair=()=>{try{const d=JSON.parse(localStorage.getItem(CLAIR)||'null');return d&&typeof d==='object'&&!Array.isArray(d)?d:null}catch(e){return null}};
/* rend les données une fois l'appli déverrouillée */
function ouvrir(){return new Promise(res=>{
  const fini=(d,neuf)=>{document.activeElement?.blur?.();$('verrou').innerHTML='';document.body.classList.remove('ferme');res({data:d,neuf})};
  if(window.top!==window.self||!window.crypto?.subtle){$('verrou').innerHTML=`<div class="vb">${TETE('Ouverture impossible','Ouvre l’appli depuis ton écran d’accueil. Tes données ne sont pas touchées.')}</div>`;return}
  let r;try{r=lire()}catch(e){$('verrou').innerHTML=`<div class="vb">${TETE('Données illisibles','Le fichier chiffré est abîmé. Ne supprime rien et préviens Claude.')}</div>`;return}
  r?ecranOuverture(fini):ecranCreation(litClair(),fini)})}

/* ---------- verrouillage automatique : au retour après une absence ---------- */
async function verrouiller(){document.body.classList.add('voile');await vider();location.reload()}
function surveiller(minutes){let parti=0;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){parti=Date.now();document.body.classList.add('voile')} // cache l'écran dans le sélecteur d'applis
    else if(parti&&Date.now()-parti>=minutes()*60000)verrouiller();
    else document.body.classList.remove('voile')})}

/* ---------- changement de mot de passe : nouvelle clé, tout est rechiffré ---------- */
async function changer(ancien,mdp,getData){
  try{await ouvrirMdp(lire(),ancien)}catch(e){return'Le mot de passe actuel est incorrect.'}
  enPause=true;await vider();
  try{await installer(mdp,getData())}catch(e){return'Le changement n’a pas abouti. Ton ancien mot de passe reste valable.'}
  finally{enPause=false;if(sale)enregistrer(src)}
  faceEnAttente=null;await enregistrer(getData);return''}

/* ---------- sauvegardes : même coffre, sans la partie Face ID ---------- */
async function exporter(){await vider();const{salt,it,code,data}=lire();return{salt,it,code,data}}
const essayerCle=async c=>{try{return await lireDonnees(c,K)}catch(e){return null}};
const ouvrirSauvegarde=async(c,mdp)=>{if(!(c.it>=100000&&c.it<=5000000))throw new Error('format');return lireDonnees(c,await ouvrirMdp(c,mdp))};

return{ouvrir,enregistrer,vider,verrouiller,surveiller,changer,exporter,essayerCle,ouvrirSauvegarde,faceDispo,faceActive,activerFace,desactiverFace,existe:()=>!!localStorage.getItem(VK),faceCommencee:()=>!!faceEnAttente,
  formNouveau:()=>BITW()+USER+CHAMP('va','Mot de passe actuel','current-password')+'<div style="height:10px"></div>'+NOUVEAU,brancherVoir,brancherBitw,lireNouveau,CHAMP};
})();
