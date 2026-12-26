const STORAGE_KEY = "dream-drawer-private-beta-v1";

const IT = {
  "The intentional indulgence":"Il lusso intenzionale","Private beta · stored on this device":"Beta privata · salvata su questo dispositivo","Fund the fantasy.":"Finanzia il tuo sogno.",
  "Create the moodboard, choose what truly deserves a place in your life, and turn real savings into something you genuinely want.":"Crea la moodboard, scegli cosa merita davvero un posto nella tua vita e trasforma risparmi reali in qualcosa che desideri davvero.",
  "Open the Dream Drawer":"Apri il Dream Drawer","No account. No bank connection. No judgment.":"Nessun account. Nessun collegamento bancario. Nessun giudizio.",
  "Today":"Oggi","Edits":"Collezioni","Drawer":"Cassetto","Shelf":"Scaffale","Choose your first obsession.":"Scegli il tuo primo desiderio.",
  "Build a moodboard in Edits, then move one item into your active Dream Drawer.":"Crea una moodboard nelle Collezioni, poi scegli un articolo come desiderio attivo.",
  "Your current goal will appear here with its real funding progress.":"Qui apparirà il tuo obiettivo con i progressi reali.","Explore the Edits":"Esplora le collezioni","How it works":"Come funziona",
  "1. Cast the moodboard":"1. Crea la moodboard","2. Pick one real priority":"2. Scegli una priorità reale","3. Add money actually set aside":"3. Aggiungi denaro realmente risparmiato",
  "Current obsession":"Desiderio attuale","Real money set aside":"Denaro realmente risparmiato","Add a win  +":"Aggiungi un risparmio  +","Recent wins":"Risparmi recenti","Your first contribution will appear here.":"Il tuo primo risparmio apparirà qui.",
  "Choose your era.":"Scegli il tuo stile.","Follow an Edit or ignore the assignment and create your own world.":"Segui una collezione oppure crea liberamente il tuo mondo.","No rules · entirely yours":"Nessuna regola · completamente tuo","Add anything you want →":"Aggiungi ciò che vuoi →","Five pieces · create your version →":"Cinque pezzi · crea la tua versione →",
  "My Own Edit":"La mia collezione","No assigned aesthetic. Add whatever belongs in your world.":"Nessuna estetica assegnata. Aggiungi tutto ciò che appartiene al tuo mondo.","← All collections":"← Tutte le collezioni","Your current edit":"La tua collezione","Build your world":"Crea il tuo mondo","Cast the wardrobe":"Crea il guardaroba","Private trial":"Test privato","Add anything":"Aggiungi qualsiasi cosa","Open these in the Drawer":"Apri nel Cassetto",
  "The Dream Drawer.":"Il Dream Drawer.","Everything is visible. Only one item gets your active attention.":"Tutto è visibile. Un solo articolo riceve la tua attenzione attiva.","Your drawer is empty. Add products to one of your Edits first.":"Il tuo cassetto è vuoto. Prima aggiungi prodotti a una collezione.","Build a moodboard":"Crea una moodboard",
  "Your wins, displayed.":"I tuoi successi, in mostra.","Purchased, held or leveled up—every intentional decision counts.":"Acquistato, conservato o trasferito: ogni decisione intenzionale conta.","The collection · Vol. 01":"La collezione · Vol. 01","Future icon":"Icona futura","Reserved":"Riservato",
  "Private beta.":"Beta privata.","Your data stays in this browser. Export a backup before clearing it.":"I tuoi dati restano in questo browser. Esporta un backup prima di cancellarli.","Storage":"Archiviazione","On this device":"Su questo dispositivo","Bank connection":"Collegamento bancario","None":"Nessuno","Active collection":"Collezione attiva","Your data":"I tuoi dati","Export backup":"Esporta backup","Import backup":"Importa backup","Reset private beta":"Azzera la beta privata",
  "Language":"Lingua","Currency":"Valuta","Your Dream Drawer.":"Il tuo Dream Drawer.","Choose what is saved, synced and shared.":"Scegli cosa salvare, sincronizzare e condividere.","Cloud backup":"Backup cloud","Ready for Supabase":"Pronto per Supabase","Your launch configuration has not been added yet. Everything still works locally.":"La configurazione di lancio non è ancora stata aggiunta. Tutto continua a funzionare sul dispositivo.","Save across devices":"Salva su più dispositivi","Protect your Dream Drawer":"Proteggi il tuo Dream Drawer","Enter your email and we’ll send a secure sign-in link. No password needed.":"Inserisci la tua email e riceverai un link sicuro. Non serve una password.","Send link":"Invia il link","This device + cloud":"Dispositivo + cloud","Help improve the beta":"Aiuta a migliorare la beta","Share feature-use events, never product photos or amounts.":"Condividi soltanto l’uso delle funzioni, mai foto o importi.","Reset this device":"Azzera questo dispositivo","Delete account and cloud data":"Elimina account e dati cloud","Data deletion":"Eliminazione dati","Edit this piece.":"Modifica questo articolo.","Cast this piece.":"Aggiungi questo articolo.","Drag the image to move it · use the slider to zoom":"Trascina l’immagine per spostarla · usa il cursore per ingrandire","Fit":"Adatta","Original":"Originale","Remove white background":"Rimuovi sfondo bianco","Optional and reversible. Use Original if pale details disappear.":"Opzionale e reversibile. Usa Originale se scompaiono dettagli chiari.","Product screenshot (choose again to replace)":"Immagine prodotto (scegli di nuovo per sostituire)","Product screenshot":"Immagine prodotto","Your category":"La tua categoria","Product name":"Nome prodotto","Price":"Prezzo","Product link (optional)":"Link prodotto (facoltativo)","Save this framing":"Salva l’inquadratura","Remove this item":"Rimuovi questo articolo","Cancel":"Annulla",
  "Add a real win.":"Aggiungi un risparmio reale.","Only record money you genuinely set aside. Imaginary “I nearly bought it” money does not count.":"Registra solo denaro realmente messo da parte. Il denaro immaginario di un acquisto evitato non conta.","Skipped the makeup":"Ho rinunciato al make-up","Aperitivo at home":"Aperitivo a casa","Sold something":"Ho venduto qualcosa","Added money directly":"Ho aggiunto denaro","Or write your own":"Oppure scrivi il tuo","Amount actually set aside":"Importo realmente messo da parte","Fund the dream":"Finanzia il sogno","Not now":"Non ora"
};
function localize(root=document){
  if(state.language!=="it")return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while(node=walker.nextNode()){const raw=node.nodeValue,trim=raw.trim();if(IT[trim])node.nodeValue=raw.replace(trim,IT[trim]);}
  root.querySelectorAll?.("input[placeholder]").forEach(input=>{const value=input.getAttribute("placeholder");const placeholders={"e.g. Everyday bag":"es. Borsa quotidiana","e.g. Black cat-eye sunglasses":"es. Occhiali neri cat-eye","e.g. Walked instead of taking a taxi":"es. Ho camminato invece di prendere un taxi"};if(placeholders[value])input.placeholder=placeholders[value];});
}

const templates = {
  editor: {
    id:"editor", name:"The Editor-in-Chief Edit", theme:"editor",
    description:"Icy tailoring, severe sunglasses and accessories that enter the room first.",
    categories:["Intimidating sunglasses","Authority bag","Immaculate coat","Statement heels","Power accessory"]
  },
  uppereast: {
    id:"uppereast", name:"The Upper East Side Edit", theme:"uppereast",
    description:"Headbands, polished coats and beautifully strategic dressing.",
    categories:["Signature headband","Structured mini bag","Polished jacket","Ballet flats or loafers","Occasion dress"]
  },
  italy: {
    id:"italy", name:"Italian Summer", theme:"italy",
    description:"Sunlit linen, excellent sunglasses and one fragrance people remember.",
    categories:["Statement sunglasses","Linen look","Leather sandals","Summer bag","Signature fragrance"]
  },
  custom: {
    id:"custom", name:"My Own Edit", theme:"custom",
    description:"No assigned aesthetic. Add whatever belongs in your world.",
    categories:[]
  }
};

const seeds = {
  perfume:{name:"J’adore perfume",price:125,image:"assets/perfume.webp"},
  glasses:{name:"Chanel sunglasses",price:430,image:"assets/glasses.webp"},
  bag:{name:"Chloé mini bag",price:1250,image:"assets/bag.webp"},
  shoes:{name:"Christian Louboutin pumps",price:695,image:"assets/shoes.webp"}
};

function initialState(){
  return {
    onboarded:false, route:"today", activeCollection:"editor", activeGoal:null, language:"en", profileName:"",
    boards:{editor:[],uppereast:[],italy:[],custom:[]}, goalFunds:{}, contributions:[], shelf:[], currency:"€",
    telemetryConsent:false, updatedAt:new Date().toISOString(), version:7
  };
}

let state = loadState();
let modalState = null;
let cloudSession = null;
let cloudStatus = "local";
let cloudSyncTimer = null;

function loadState(){
  try { return {...initialState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}; }
  catch { return initialState(); }
}
function save(options={}){
  if(options.touch!==false) state.updatedAt=new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
    if(options.sync!==false) scheduleCloudSync();
    return true;
  }
  catch { setTimeout(()=>toast("This browser is out of local storage. Export a backup and remove large images."),0); return false; }
}
function scheduleCloudSync(){
  if(!cloudSession||!window.DDCloud?.available)return;
  cloudStatus="pending";
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer=setTimeout(async()=>{
    try{await window.DDCloud.saveUserState(state);cloudStatus="synced";}
    catch(error){cloudStatus="error";console.warn("Dream Drawer sync failed",error);}
    if(state.route==="profile")render();
  },700);
}
function track(name,properties={}){
  if(state.telemetryConsent&&cloudSession)window.DDCloud?.track(name,properties).catch(()=>{});
}
async function migrateImagesForCloud(){
  if(!cloudSession)return;
  let changed=false;
  for(const [collectionId,items] of Object.entries(state.boards||{})){
    const migrated=[];
    for(const item of items){
      const needsUpload=[["image","imagePath"],["originalImage","originalImagePath"],["sourceImage","sourceImagePath"],["cleanedSource","cleanedSourcePath"]]
        .some(([field,pathField])=>item[field]?.startsWith?.("data:")&&!item[pathField]);
      if(needsUpload){migrated.push(await window.DDCloud.uploadItemImages(item));changed=true;}
      else migrated.push(item);
    }
    state.boards[collectionId]=migrated;
  }
  const boardItems=Object.values(state.boards||{}).flat();
  const migratedShelf=[];
  for(const shelfItem of state.shelf||[]){
    const boardMatch=boardItems.find(item=>item.id===shelfItem.id);
    if(boardMatch){
      const paths=Object.fromEntries(Object.entries(boardMatch).filter(([key])=>key.endsWith("Path")));
      if(Object.keys(paths).some(key=>paths[key]&&!shelfItem[key]))changed=true;
      migratedShelf.push({...shelfItem,...paths});continue;
    }
    const needsUpload=[["image","imagePath"],["originalImage","originalImagePath"],["sourceImage","sourceImagePath"],["cleanedSource","cleanedSourcePath"]]
      .some(([field,pathField])=>shelfItem[field]?.startsWith?.("data:")&&!shelfItem[pathField]);
    if(needsUpload){migratedShelf.push(await window.DDCloud.uploadItemImages(shelfItem));changed=true;}
    else migratedShelf.push(shelfItem);
  }
  state.shelf=migratedShelf;
  if(changed)save({sync:false});
}
function money(value){ return `${state.currency}${Number(value||0).toLocaleString(undefined,{maximumFractionDigits:2})}`; }
function goalItem(){
  if(!state.activeGoal) return null;
  const board = state.boards[state.activeGoal.collectionId]||[];
  return board.find(item=>item.id===state.activeGoal.itemId)||null;
}
function funded(){ return state.activeGoal ? Number(state.goalFunds?.[state.activeGoal.itemId]||0) : 0; }
function progress(){ const item=goalItem(); return item?.price ? Math.min(100,Math.round(funded()/item.price*100)) : 0; }
function toast(message){ const el=document.querySelector("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2200); }
function id(){ return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`; }
function initials(name){const parts=String(name||"").trim().split(/\s+/).filter(Boolean);return parts.length?`${parts[0][0]}${parts.length>1?parts.at(-1)[0]:""}`.toUpperCase():"DD";}

function shell(content){
  return `<header class="topbar"><div><div class="eyebrow">The intentional indulgence</div><div class="brand">Dream Drawer</div></div><button class="avatar" data-action="profile" aria-label="Open profile">${escapeHtml(initials(state.profileName))}</button></header><main class="page">${content}</main>${nav()}`;
}
function nav(){
  const items=[["today","✦","Today"],["edits","▦","Edits"],["drawer","▤","Drawer"],["shelf","◇","Shelf"]];
  return `<nav class="bottom-nav" aria-label="Primary navigation">${items.map(([route,icon,label])=>`<button class="nav-btn ${state.route===route?"active":""}" data-route="${route}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`).join("")}</nav>`;
}

function welcome(){
  return `<section class="welcome"><div class="trial-preferences"><select id="language-select" aria-label="Language"><option value="en" ${state.language==="en"?"selected":""}>English</option><option value="it" ${state.language==="it"?"selected":""}>Italiano</option></select><select id="currency-select" aria-label="Currency"><option value="€" ${state.currency==="€"?"selected":""}>EUR €</option><option value="$" ${state.currency==="$"?"selected":""}>USD $</option></select></div><div class="splash-brand"><div class="splash-dd">DD</div><div class="splash-line"></div><div class="splash-wordmark">DREAM DRAWER</div></div><div class="welcome-entry"><label for="welcome-name">${state.language==="it"?"Come vuoi che ti chiamiamo?":"What should we call you?"}</label><input id="welcome-name" maxlength="40" value="${escapeAttribute(state.profileName)}" placeholder="${state.language==="it"?"Nome o nickname":"Name or nickname"}"><button class="primary" data-action="start">${state.language==="it"?"Apri il Dream Drawer":"Open the Dream Drawer"}</button><div class="welcome-note">${state.language==="it"?"Nessun account. Nessun collegamento bancario. Nessun giudizio.":"No account. No bank connection. No judgment."}</div></div></section>`;
}

function today(){
  const item=goalItem();
  if(!item) return shell(`<h1 class="page-title">Choose your first obsession.</h1><p class="page-subtitle">Build a moodboard in Edits, then move one item into your active Dream Drawer.</p><div class="empty">Your current goal will appear here with its real funding progress.<br><br><button class="primary" data-route="edits">Explore the Edits</button></div><div class="section-head"><h2>How it works</h2></div><div class="settings"><div class="setting"><span>1. Cast the moodboard</span><strong>Edits</strong></div><div class="setting"><span>2. Pick one real priority</span><strong>Drawer</strong></div><div class="setting"><span>3. Add money actually set aside</span><strong>Today</strong></div></div>`);
  const pct=progress();
  const heroImage=item.originalImage||item.sourceImage||item.image;
  return shell(`<section class="hero"><div class="hero-top"><span class="eyebrow">Current obsession</span><span class="price-pill">${money(item.price)}</span></div><div class="hero-image"><div class="gift-frame"><svg class="gift-bow" viewBox="0 0 96 104" aria-hidden="true"><path class="bow-fill" d="M43 28C30 10 10 11 7 29c8 11 22 13 37 4zM50 28C63 9 85 14 87 32c-10 10-24 11-38 1z"/><path class="bow-tail" d="M43 35C40 53 29 72 17 91l19-8 7 13 5-57M50 37c5 18 18 35 34 49l-20-4-6 14c-6-21-9-40-10-58"/><path class="bow-knot" d="M39 26c6-5 14-3 18 2-1 8-7 12-15 9-5-2-6-7-3-11z"/></svg><img src="${heroImage}" alt="${escapeHtml(item.name)}"></div></div><div class="hero-name">${escapeHtml(item.name)}</div><div class="hero-note">${escapeHtml(templates[state.activeGoal.collectionId].name)}</div></section><div class="money-row"><div><div class="eyebrow">Real money set aside</div><div class="amount">${money(funded())} <small>of ${money(item.price)}</small></div></div><div class="percent">${pct}%</div></div><div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div><div class="meta-row"><span>${pct<25?"Next: 25%":pct<50?"Next: 50%":pct<75?"Next: 75%":"Final stretch"}</span><span>${money(Math.max(0,item.price-funded()))} to go</span></div><button class="primary" data-action="add-contribution">Add a win&nbsp; +</button><div class="quote">${pct<50?'“A small sacrifice for a disproportionately beautiful future.”':pct<100?'“The dream is becoming suspiciously realistic.”':'“Fully funded. Entirely your decision.”'}</div>${pct>=100?`<button class="secondary" style="width:100%" data-action="unlock">Choose what happens next</button>`:""}<div class="section-head"><h2>Recent wins</h2></div>${recentContributions()}`);
}
function recentContributions(){
  if(!state.contributions.length) return `<div class="empty">Your first contribution will appear here.</div>`;
  return `<div class="settings">${state.contributions.slice(-3).reverse().map(c=>`<div class="setting"><span>${escapeHtml(c.reason)}<br><small>${new Date(c.date).toLocaleDateString()}</small></span><strong>+${money(c.amount)}</strong></div>`).join("")}</div>`;
}

function edits(){
  if(!state.activeCollection) return collections();
  return board(state.activeCollection);
}
function collections(){
  return shell(`<h1 class="page-title">Choose your era.</h1><p class="page-subtitle">Follow an Edit or ignore the assignment and create your own world.</p><div class="collection-grid">${Object.values(templates).map((c,i)=>`<button class="collection-cover ${c.theme}" data-collection="${c.id}"><span class="collection-number">0${i+1}</span><div class="eyebrow">${c.id==="custom"?"No rules · entirely yours":"Unofficial screen-style homage"}</div><div class="collection-title">${c.name}</div><div class="collection-copy">${c.description}</div><div class="collection-count">${c.id==="custom"?"Add anything you want →":"Five pieces · create your version →"}</div></button>`).join("")}</div>`);
}
function board(collectionId){
  const collection=templates[collectionId];
  const items=state.boards[collectionId]||[];
  const cards=collectionId==="custom"?items.map(item=>slotCard(collectionId,item.category,item.categoryIndex,item)).join("")+`<button class="custom-add" data-action="add-custom-item"><span>＋</span>Add anything</button>`:collection.categories.map((category,index)=>slotCard(collectionId,category,index,items.find(x=>x.categoryIndex===index))).join("");
  return shell(`<button class="text-btn" data-action="all-collections">← All collections</button><section class="board-hero"><div class="eyebrow">Your current edit</div><h2>${collection.name}</h2><p>${collection.description}</p></section>${items.length||collectionId==="custom"?"":`<button class="secondary" style="width:100%;margin-top:12px" data-action="load-sample">Load a sample board to explore</button>`}<div class="section-head"><h2>${collectionId==="custom"?"Build your world":"Cast the wardrobe"}</h2><span class="eyebrow">Private trial</span></div><div class="slot-grid">${cards}</div>${items.length?`<button class="primary" style="margin-top:17px" data-route="drawer">Open these in the Drawer</button>`:""}`);
}
function slotCard(collectionId,category,index,item){
  return `<article class="slot"><div class="slot-image">${item?`<img src="${item.image}" alt="${escapeHtml(item.name)}">`:`<span class="slot-placeholder">${String(index+1).padStart(2,"0")}</span>`}</div><button class="slot-action" data-action="edit-slot" data-collection-id="${collectionId}" data-category-index="${index}">${item?"Edit":"Add"}</button><div class="slot-copy"><div class="slot-category">${escapeHtml(category)}</div><div class="slot-name">${item?escapeHtml(item.name):"Choose the piece"}</div><div class="slot-price">${item?money(item.price):"Screenshot, name and price"}</div></div></article>`;
}

function drawer(){
  const all=Object.entries(state.boards).flatMap(([collectionId,items])=>items.map(item=>({...item,collectionId})));
  return shell(`<h1 class="page-title">The Dream Drawer.</h1><p class="page-subtitle">Everything is visible. Only one item gets your active attention.</p>${all.length?`<div class="drawer"><div class="drawer-lip"></div><div class="drawer-list">${all.map(item=>`<button class="drawer-item ${state.activeGoal?.itemId===item.id?"active":""}" data-action="set-goal" data-item-id="${item.id}" data-collection-id="${item.collectionId}"><div class="drawer-img"><img src="${item.image}" alt=""></div><div><div class="drawer-title">${escapeHtml(item.name)}</div><div class="drawer-meta">${escapeHtml(item.category)} · ${state.activeGoal?.itemId===item.id?`${progress()}% funded`:templates[item.collectionId].name}</div></div><div class="drawer-price">${money(item.price)}</div></button>`).join("")}</div></div>`:`<div class="empty">Your drawer is empty. Add products to one of your Edits first.<br><br><button class="primary" data-route="edits">Build a moodboard</button></div>`}`);
}

function shelf(){
  return shell(`<h1 class="page-title">Your wins, displayed.</h1><p class="page-subtitle">Purchased, held or leveled up—every intentional decision counts.</p><section class="shelf"><div class="shelf-label">The collection · Vol. 01</div><div class="shelf-row">${[0,1,2].map(i=>shelfObject(state.shelf[i],i)).join("")}</div><div class="shelf-row" style="margin-top:18px">${[3,4,5].map(i=>shelfObject(state.shelf[i],i)).join("")}</div></section><div class="quote">“Not clutter. A highly edited retrospective.”</div>`);
}
function shelfObject(item,index){
  if(!item) return `<div class="shelf-object" style="opacity:.43"><div style="font-family:Georgia,serif;font-size:32px;font-style:italic">${String(index+1).padStart(2,"0")}</div><div class="shelf-name">Future icon</div><div class="shelf-status">Reserved</div></div>`;
  return `<div class="shelf-object"><img src="${item.image}" alt="${escapeHtml(item.name)}"><div class="shelf-name">${escapeHtml(item.name)}</div><div class="shelf-status">${escapeHtml(item.status)}</div></div>`;
}

function cloudPanel(){
  if(!window.DDCloud?.configured)return `<div class="cloud-card"><div><div class="eyebrow">Cloud backup</div><h3>Ready for Supabase</h3><p>Your launch configuration has not been added yet. Everything still works locally.</p></div><span class="status-pill local">Local</span></div>`;
  if(!cloudSession)return `<div class="cloud-card"><div class="eyebrow">Save across devices</div><h3>Protect your Dream Drawer</h3><p>Enter your email and we’ll send a secure sign-in link. No password needed.</p><div class="inline-form"><input id="cloud-email" type="email" autocomplete="email" placeholder="you@example.com"><button class="mini-action" data-action="cloud-link">Send link</button></div></div></div>`;
  const statusLabel=cloudStatus==="synced"?"Synced":cloudStatus==="pending"?"Saving…":cloudStatus==="error"?"Retry needed":"On this device";
  return `<div class="cloud-card"><div><div class="eyebrow">Cloud backup</div><h3>${escapeHtml(cloudSession.user.email||"Signed in")}</h3><p>Your Drawer is available after signing in on another device.</p></div><span class="status-pill ${cloudStatus}">${statusLabel}</span></div><button class="secondary" style="width:100%;margin-top:10px" data-action="sync-now">Sync now</button><button class="text-btn profile-link" data-action="cloud-signout">Sign out</button>`;
}
function profile(){
  return shell(`<h1 class="page-title">Your Dream Drawer.</h1><p class="page-subtitle">Choose what is saved, synced and shared.</p>${cloudPanel()}<div class="settings"><label class="setting"><span>${state.language==="it"?"Nome o nickname":"Name or nickname"}</span><input id="profile-name" maxlength="40" value="${escapeAttribute(state.profileName)}"></label><label class="setting"><span>Language</span><select id="language-select"><option value="en" ${state.language==="en"?"selected":""}>English</option><option value="it" ${state.language==="it"?"selected":""}>Italiano</option></select></label><label class="setting"><span>Currency</span><select id="currency-select"><option value="€" ${state.currency==="€"?"selected":""}>EUR €</option><option value="$" ${state.currency==="$"?"selected":""}>USD $</option></select></label><label class="setting"><span>Help improve the beta<small>Share feature-use events, never product photos or amounts.</small></span><input id="telemetry-consent" type="checkbox" ${state.telemetryConsent?"checked":""}></label><div class="setting"><span>Storage</span><strong>${cloudSession?"This device + cloud":"On this device"}</strong></div><div class="setting"><span>Bank connection</span><strong>None</strong></div><div class="setting"><span>Active collection</span><strong>${state.activeCollection?templates[state.activeCollection].name:"None"}</strong></div></div><div class="section-head"><h2>Your data</h2></div><button class="primary" data-action="export">Export backup</button><button class="secondary" style="width:100%;margin-top:11px" data-action="import">Import backup</button><input type="file" id="import-file" accept="application/json" hidden><button class="danger" style="width:100%;margin-top:11px" data-action="reset">Reset this device</button>${cloudSession?`<button class="danger outline" style="width:100%;margin-top:11px" data-action="delete-account">Delete account and cloud data</button>`:""}<div class="legal-links"><a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a><a href="delete-account.html" target="_blank" rel="noopener">Data deletion</a><span>Beta v7</span></div>`);
}

function openSlotModal(collectionId,categoryIndex){
  const collection=templates[collectionId];
  const existing=(state.boards[collectionId]||[]).find(x=>x.categoryIndex===categoryIndex);
  const category=existing?.category||collection.categories[categoryIndex]||"Personal pick";
  const original=existing?.sourceImage||existing?.image||null;
  const source=existing?.cleanedSource||original;
  const frame=existing?.frame||{zoom:1,x:0,y:0};
  modalState={type:"slot",collectionId,categoryIndex,image:existing?.image||"",original,source,cleanedSource:existing?.cleanedSource||null,zoom:frame.zoom||1,x:frame.x||0,y:frame.y||0};
  showModal(`<div class="grabber"></div><h2>${existing?"Edit":"Cast"} this piece.</h2><p>${escapeHtml(category)}</p><div class="crop-stage" id="crop-stage">${source?`<img id="crop-image" src="${source}" alt="Product preview" draggable="false">`:`<span>Upload the exact product, then drag it into place.</span>`}</div><div class="crop-hint">Drag the image to move it · use the slider to zoom</div><div class="crop-controls"><button class="mini-action" data-action="reset-frame">Fit</button><label for="crop-zoom">−</label><input id="crop-zoom" type="range" min="0.55" max="2.5" step="0.01" value="${modalState.zoom}"><label for="crop-zoom">＋</label></div><div class="cleanup-controls"><button class="mini-action ${modalState.cleanedSource?"":"selected"}" data-action="use-original">Original</button><button class="mini-action ${modalState.cleanedSource?"selected":""}" data-action="remove-background">Remove white background</button></div><div class="cleanup-note">Optional and reversible. Use Original if pale details disappear.</div><div class="field"><label for="product-image">Product screenshot${existing?" (choose again to replace)":""}</label><input id="product-image" type="file" accept="image/*"></div>${collectionId==="custom"?`<div class="field"><label for="product-category">Your category</label><input id="product-category" maxlength="40" value="${escapeAttribute(category)}" placeholder="e.g. Everyday bag"></div>`:""}<div class="field"><label for="product-name">Product name</label><input id="product-name" value="${existing?escapeAttribute(existing.name):""}" placeholder="e.g. Black cat-eye sunglasses"></div><div class="field"><label for="product-price">Price</label><input id="product-price" type="number" min="1" step="0.01" value="${existing?.price||""}" placeholder="430"></div><div class="field"><label for="product-link">Product link (optional)</label><input id="product-link" type="url" value="${existing?escapeAttribute(existing.link||""):""}" placeholder="https://..."></div><button class="primary" data-action="save-slot">Save this framing</button>${existing?`<button class="danger" style="width:100%;margin-top:9px" data-action="delete-slot">Remove this item</button>`:""}<button class="secondary" style="width:100%;margin-top:9px" data-action="close-modal">Cancel</button>`);
  updateCropPreview();
}

function openContributionModal(){
  modalState={type:"contribution",reason:"Aperitivo at home"};
  showModal(`<div class="grabber"></div><h2>Add a real win.</h2><p>Only record money you genuinely set aside. Imaginary “I nearly bought it” money does not count.</p><div class="reason-grid">${["Skipped the makeup","Aperitivo at home","Sold something","Added money directly"].map((r,i)=>`<button class="reason ${i===1?"selected":""}" data-reason="${r}">${r}</button>`).join("")}</div><div class="field"><label for="custom-reason">Or write your own</label><input id="custom-reason" maxlength="60" placeholder="e.g. Walked instead of taking a taxi"></div><div class="field"><label for="contribution-amount">Amount actually set aside</label><input id="contribution-amount" type="number" min="1" step="0.01" value="40"></div><button class="primary" data-action="save-contribution">Fund the dream</button><button class="secondary" style="width:100%;margin-top:9px" data-action="close-modal">Not now</button>`);
}

function openUnlockModal(){
  showModal(`<div class="grabber"></div><div class="eyebrow">Goal complete</div><h2>Fully funded.<br>Entirely your decision.</h2><p>The money is ready. You are still in charge.</p><div class="decision-grid"><button class="decision claim" data-decision="Purchased"><b>Claim it</b><small>Buy it and place it on your Shelf.</small></button><button class="decision" data-decision="Funded"><b>Hold it</b><small>Keep the money reserved while you decide.</small></button><button class="decision" data-decision="Leveled up"><b>Level up</b><small>Record the win, then choose a larger dream.</small></button></div><button class="secondary" style="width:100%" data-action="close-modal">I need a minute</button>`);
}
function showModal(inner){ document.querySelector("#modal-root").innerHTML=`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true">${inner}</section></div>`;localize(document.querySelector("#modal-root")); }
function closeModal(){ document.querySelector("#modal-root").innerHTML=""; modalState=null; }

async function compressSource(source){
  const objectUrl=source instanceof File ? URL.createObjectURL(source) : source;
  const img=new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=objectUrl;});
  const max=1200,scale=Math.min(1,max/Math.max(img.width,img.height));
  const work=document.createElement("canvas");work.width=Math.max(1,Math.round(img.width*scale));work.height=Math.max(1,Math.round(img.height*scale));
  work.getContext("2d").drawImage(img,0,0,work.width,work.height);
  if(source instanceof File) URL.revokeObjectURL(objectUrl);
  return work.toDataURL("image/webp",.88);
}
async function renderFramedImage(source,zoom=1,x=0,y=0){
  const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=source;});
  const out=document.createElement("canvas");out.width=600;out.height=600;const outCtx=out.getContext("2d");
  const fit=Math.min(560/img.width,560/img.height),drawW=img.width*fit*zoom,drawH=img.height*fit*zoom;
  outCtx.drawImage(img,(600-drawW)/2+x*(600/280),(600-drawH)/2+y*(600/280),drawW,drawH);
  return out.toDataURL("image/webp",.86);
}
async function removeEdgeBackground(source){
  const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=source;});
  const canvas=document.createElement("canvas"),max=900,scale=Math.min(1,max/Math.max(img.width,img.height));canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
  const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),data=pixels.data,w=canvas.width,h=canvas.height,corners=[[0,0],[w-1,0],[0,h-1],[w-1,h-1]];
  const bg=corners.reduce((a,[x,y])=>{const p=(y*w+x)*4;a[0]+=data[p];a[1]+=data[p+1];a[2]+=data[p+2];return a;},[0,0,0]).map(v=>v/4);
  const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
  const similar=i=>{
    const p=i*4,r=data[p],g=data[p+1],b=data[p+2],dr=r-bg[0],dg=g-bg[1],db=b-bg[2];
    const distance=Math.sqrt(dr*dr+dg*dg+db*db),light=(r+g+b)/3,neutral=Math.max(r,g,b)-Math.min(r,g,b)<18;
    return data[p+3]<20||(distance<28&&light>235&&neutral);
  };
  const push=i=>{if(!seen[i]&&similar(i)){seen[i]=1;queue[tail++]=i;}};
  for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
  while(head<tail){const i=queue[head++],x=i%w,y=(i/w)|0;data[i*4+3]=0;if(x)push(i-1);if(x<w-1)push(i+1);if(y)push(i-w);if(y<h-1)push(i+w);}
  ctx.putImageData(pixels,0,0);return canvas.toDataURL("image/webp",.9);
}
function updateCropPreview(){
  const img=document.querySelector("#crop-image");if(!img||!modalState)return;
  img.style.transform=`translate(${modalState.x}px,${modalState.y}px) scale(${modalState.zoom})`;
  const slider=document.querySelector("#crop-zoom");if(slider)slider.value=modalState.zoom;
}

function render(){
  if(!state.onboarded){ document.querySelector("#app").innerHTML=welcome();localize(document.querySelector("#app")); return; }
  const views={today,edits,drawer,shelf,profile};
  document.querySelector("#app").innerHTML=(views[state.route]||today)();localize(document.querySelector("#app"));
}

document.addEventListener("click",async event=>{
  const button=event.target.closest("button"); if(!button)return;
  if(button.dataset.route){ state.route=button.dataset.route; save(); render(); return; }
  if(button.dataset.collection){ state.activeCollection=button.dataset.collection; save(); render(); return; }
  const action=button.dataset.action;
  if(action==="start"){const name=document.querySelector("#welcome-name")?.value.trim();if(!name){toast(state.language==="it"?"Inserisci un nome o nickname.":"Add a name or nickname.");return;}state.profileName=name;state.onboarded=true;state.route="edits";save();track("onboarding_complete",{language:state.language,currency:state.currency});render();return;}
  if(action==="profile"){state.route="profile";save();render();return;}
  if(action==="all-collections"){state.activeCollection=null;save();render();return;}
  if(action==="edit-slot"){openSlotModal(button.dataset.collectionId,Number(button.dataset.categoryIndex));return;}
  if(action==="add-custom-item"){
    const items=state.boards.custom||[];const next=items.length?Math.max(...items.map(item=>item.categoryIndex))+1:0;openSlotModal("custom",next);return;
  }
  if(action==="reset-frame"&&modalState?.source){modalState.zoom=1;modalState.x=0;modalState.y=0;updateCropPreview();return;}
  if(action==="use-original"&&modalState?.original){modalState.source=modalState.original;modalState.cleanedSource=null;document.querySelector("#crop-image").src=modalState.source;document.querySelectorAll(".cleanup-controls .mini-action").forEach(x=>x.classList.toggle("selected",x.dataset.action==="use-original"));return;}
  if(action==="remove-background"&&modalState?.original){button.disabled=true;button.textContent="Cleaning…";modalState.cleanedSource=await removeEdgeBackground(modalState.original);modalState.source=modalState.cleanedSource;document.querySelector("#crop-image").src=modalState.source;document.querySelectorAll(".cleanup-controls .mini-action").forEach(x=>x.classList.toggle("selected",x.dataset.action==="remove-background"));button.disabled=false;button.textContent="Remove white background";return;}
  if(action==="load-sample"){
    const collectionId=state.activeCollection;const sample=[seeds.glasses,seeds.bag,seeds.shoes,seeds.perfume];
    state.boards[collectionId]=sample.map((item,index)=>({id:id(),categoryIndex:index,category:templates[collectionId].categories[index],name:item.name,price:item.price,link:"",image:item.image}));save();render();toast("Sample board loaded. Replace anything with your own picks.");return;
  }
  if(action==="close-modal"){closeModal();return;}
  if(button.dataset.reason){modalState.reason=button.dataset.reason;document.querySelectorAll(".reason").forEach(x=>x.classList.toggle("selected",x===button));return;}
  if(action==="save-slot"){
    const name=document.querySelector("#product-name").value.trim(); const price=Number(document.querySelector("#product-price").value); const link=document.querySelector("#product-link").value.trim();
    if(!name||!price||!modalState.source){toast("Add an image, name and valid price first.");return;}
    button.disabled=true;button.textContent="Saving…";modalState.image=await renderFramedImage(modalState.source,modalState.zoom,modalState.x,modalState.y);const originalImage=await renderFramedImage(modalState.original,modalState.zoom,modalState.x,modalState.y);
    const list=state.boards[modalState.collectionId]||[]; const existing=list.find(x=>x.categoryIndex===modalState.categoryIndex);
    const category=modalState.collectionId==="custom"?(document.querySelector("#product-category")?.value.trim()||"Personal pick"):templates[modalState.collectionId].categories[modalState.categoryIndex];
    let item={id:existing?.id||id(),categoryIndex:modalState.categoryIndex,category,name,price,link,image:modalState.image,originalImage,sourceImage:modalState.original,cleanedSource:modalState.cleanedSource,frame:{zoom:modalState.zoom,x:modalState.x,y:modalState.y}};
    if(cloudSession){try{item=await window.DDCloud.uploadItemImages(item);}catch(error){console.warn(error);toast("Saved locally. Cloud image upload will need another try.");}}
    state.boards[modalState.collectionId]=[...list.filter(x=>x.categoryIndex!==modalState.categoryIndex),item].sort((a,b)=>a.categoryIndex-b.categoryIndex);
    save();track(existing?"item_updated":"item_added",{collection:modalState.collectionId});closeModal();render();toast("Added to your moodboard.");return;
  }
  if(action==="delete-slot"&&modalState){
    const list=state.boards[modalState.collectionId]||[],existing=list.find(x=>x.categoryIndex===modalState.categoryIndex);if(!existing)return;
    if(!confirm(`Remove ${existing.name} from your moodboard?`))return;
    state.boards[modalState.collectionId]=list.filter(x=>x.id!==existing.id);if(state.activeGoal?.itemId===existing.id)state.activeGoal=null;if(state.goalFunds)delete state.goalFunds[existing.id];save();closeModal();render();toast("Item removed.");return;
  }
  if(action==="set-goal"){
    state.goalFunds=state.goalFunds||{};
    state.activeGoal={itemId:button.dataset.itemId,collectionId:button.dataset.collectionId};state.route="today";save();track("goal_selected",{collection:button.dataset.collectionId});render();toast("New current obsession selected. Earlier progress is preserved.");return;
  }
  if(action==="add-contribution"){openContributionModal();return;}
  if(action==="save-contribution"){
    const amount=Number(document.querySelector("#contribution-amount").value); if(!amount||amount<=0){toast("Enter a real amount first.");return;}
    const customReason=document.querySelector("#custom-reason")?.value.trim();
    state.goalFunds=state.goalFunds||{};state.goalFunds[state.activeGoal.itemId]=Math.min(goalItem().price,funded()+amount);state.contributions.push({id:id(),itemId:state.activeGoal.itemId,amount,reason:customReason||modalState.reason,date:new Date().toISOString()});save();track("contribution_added");closeModal();render();toast("The dream just moved closer.");return;
  }
  if(action==="unlock"){openUnlockModal();return;}
  if(button.dataset.decision){
    const item=goalItem();state.shelf.unshift({...item,status:button.dataset.decision,date:new Date().toISOString()});delete state.goalFunds[state.activeGoal.itemId];state.activeGoal=null;save();track("goal_completed",{decision:button.dataset.decision});closeModal();state.route="shelf";render();toast(`Marked as ${button.dataset.decision}.`);return;
  }
  if(action==="share-board"){toast("Shareable moodboard export is the next beta feature.");return;}
  if(action==="export"){
    const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="dream-drawer-backup.json";a.click();URL.revokeObjectURL(url);toast("Backup exported.");return;
  }
  if(action==="import"){document.querySelector("#import-file").click();return;}
  if(action==="cloud-link"){
    const email=document.querySelector("#cloud-email")?.value.trim();if(!email){toast("Add your email first.");return;}
    button.disabled=true;button.textContent="Sending…";
    try{await window.DDCloud.sendMagicLink(email);toast("Check your email for the secure sign-in link.");}
    catch(error){toast(error.message||"The sign-in link could not be sent.");}
    button.disabled=false;button.textContent="Send link";return;
  }
  if(action==="sync-now"){try{cloudStatus="pending";render();await window.DDCloud.saveUserState(state);cloudStatus="synced";render();toast("Dream Drawer synced.");}catch(error){cloudStatus="error";render();toast("Sync failed. Please try again.");}return;}
  if(action==="cloud-signout"){await window.DDCloud.signOut();cloudSession=null;cloudStatus="local";render();toast("Signed out. This device keeps its local copy.");return;}
  if(action==="delete-account"&&confirm("Permanently delete your Dream Drawer account, cloud data and uploaded images? This cannot be undone.")){
    button.disabled=true;button.textContent="Deleting…";
    try{await window.DDCloud.deleteAccount();localStorage.removeItem(STORAGE_KEY);state=initialState();cloudSession=null;cloudStatus="local";render();toast("Your account and cloud data were deleted.");}
    catch(error){button.disabled=false;button.textContent="Delete account and cloud data";toast("Deletion failed. Please contact the privacy email in the policy.");}
    return;
  }
  if(action==="reset"&&confirm("Delete all private-beta data from this browser?")){localStorage.removeItem(STORAGE_KEY);state=initialState();render();toast("Private beta reset.");}
});

document.addEventListener("change",async event=>{
  if(event.target.id==="profile-name"){state.profileName=event.target.value.trim();save();render();return;}
  if(event.target.id==="language-select"){state.language=event.target.value;save();render();return;}
  if(event.target.id==="currency-select"){state.currency=event.target.value;save();render();toast(state.language==="it"?"Valuta aggiornata. Gli importi non sono stati convertiti.":"Currency updated. Existing amounts were not converted.");return;}
  if(event.target.id==="telemetry-consent"){state.telemetryConsent=event.target.checked;save();if(state.telemetryConsent)track("analytics_opt_in");render();return;}
  if(event.target.id==="product-image"&&event.target.files[0]){
    modalState.original=await compressSource(event.target.files[0]);modalState.source=modalState.original;modalState.cleanedSource=null;modalState.zoom=1;modalState.x=0;modalState.y=0;
    document.querySelector("#crop-stage").innerHTML=`<img id="crop-image" src="${modalState.source}" alt="Product preview" draggable="false">`;updateCropPreview();
  }
  if(event.target.id==="import-file"&&event.target.files[0]){
    try{state={...initialState(),...JSON.parse(await event.target.files[0].text())};save();render();toast("Backup imported.");}catch{toast("That backup file could not be read.");}
  }
});

document.addEventListener("input",event=>{
  if(event.target.id==="crop-zoom"&&modalState){modalState.zoom=Number(event.target.value);updateCropPreview();}
});
let cropDrag=null;
document.addEventListener("pointerdown",event=>{
  const stage=event.target.closest("#crop-stage");if(!stage||!modalState?.source)return;
  cropDrag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,x:modalState.x,y:modalState.y};stage.setPointerCapture(event.pointerId);stage.classList.add("dragging");
});
document.addEventListener("pointermove",event=>{
  if(!cropDrag||event.pointerId!==cropDrag.pointerId)return;
  modalState.x=Math.max(-220,Math.min(220,cropDrag.x+event.clientX-cropDrag.startX));modalState.y=Math.max(-220,Math.min(220,cropDrag.y+event.clientY-cropDrag.startY));updateCropPreview();
});
document.addEventListener("pointerup",event=>{
  if(!cropDrag||event.pointerId!==cropDrag.pointerId)return;document.querySelector("#crop-stage")?.classList.remove("dragging");cropDrag=null;
});

function escapeHtml(value){return String(value??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));}
function escapeAttribute(value){return escapeHtml(value);}

async function initializeCloud(){
  if(!window.DDCloud?.available)return;
  try{
    cloudSession=await window.DDCloud.session();
    if(cloudSession){
      await migrateImagesForCloud();
      const remote=await window.DDCloud.loadUserState();
      if(remote?.state&&new Date(remote.updatedAt)>new Date(state.updatedAt||0)){
        state={...initialState(),...remote.state};save({sync:false,touch:false});
      }else if(state.onboarded){await window.DDCloud.saveUserState(state);}
      cloudStatus="synced";
    }
    window.DDCloud.onAuthChange(async current=>{
      const wasSignedIn=Boolean(cloudSession);cloudSession=current;
      if(current&&!wasSignedIn){
        await migrateImagesForCloud();
        const remote=await window.DDCloud.loadUserState();
        if(remote?.state&&new Date(remote.updatedAt)>new Date(state.updatedAt||0)){state={...initialState(),...remote.state};save({sync:false,touch:false});}
        else if(state.onboarded)await window.DDCloud.saveUserState(state);
        cloudStatus="synced";toast("Signed in. Your Dream Drawer is protected.");
      }
      render();
    });
  }catch(error){cloudStatus="error";console.warn("Dream Drawer cloud initialization failed",error);}
  render();
}

if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(()=>{});
render();
initializeCloud();
