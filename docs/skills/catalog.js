"use strict";
const $ = id => document.getElementById(id);
const base = "/skills/";
const indexPath = base + "index-lite.json";
let index, bundles = {}, category = "", limit = 24, epoch = 0;
const shards = new Map();
const slug = /^q-[a-z]{2,16}(?:-[a-z]{2,12}){0,2}$/;
const kitName = /^kit-[a-z-]{3,32}$/;
const digest = /^[a-f0-9]{64}$/;
const LABELS = {documents:"Documenti", writing:"Scrittura", planning:"Pianificazione", radio:"Radio", kit:"Kit",
  safety:"Sicurezza online", emergency:"Emergenze", health:"Salute", home:"Casa", money:"Soldi", consumer:"Consumatori",
  admin:"Pratiche", relationships:"Relazioni", study:"Studio", thinking:"Ragionamento", travel:"Viaggi", journalism:"Giornalismo"};
const KINDS = {tool:"Strumento dell’app", chat:"Nella chat", writing:"Scrittura", document:"Dai tuoi documenti", list:"Elenchi"};
function check(ok) { if (!ok) throw Error("Catalogo non valido"); }
function element(tag, text, cls="") {
  const node=document.createElement(tag);
  node.className=cls;
  node.textContent=text;
  return node;
}
function tile(cat, cls="tile") {
  const node=element("span","",cls);
  node.dataset.cat=cat;
  node.setAttribute("aria-hidden","true");
  return node;
}
function label(cat) { return LABELS[cat] || cat[0].toUpperCase()+cat.slice(1); }
/** The title and short line in Italian when the catalog has them, in English otherwise. */
function shown(item) {
  const it=item.locales && item.locales.it;
  return it ? {title:it.title, line:it.short_desc, lang:"it"} : {title:item.name || item.title, line:item.short_desc, lang:"en"};
}
/** The name to write in the chat: its English name, the skills' language («/q-summarize»); an alias calls it too. */
function call(s) { return s.id; }
async function bytes(url, max, hash) {
  const controller=new AbortController();
  const deadline=setTimeout(()=>controller.abort(),30000);
  let reader;
  try {
    const result=await fetch(url,{credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal:controller.signal});
    const declared=result.headers.get("content-length");
    check(result.ok && (declared===null || (/^\d+$/.test(declared) && Number.isSafeInteger(Number(declared)) && Number(declared)<=max)));
    check(result.body && typeof result.body.getReader==="function");
    reader=result.body.getReader();
    const chunks=[];
    let length=0;
    while (true) {
      const {done,value}=await reader.read();
      if (done) break;
      check(value.length<=max-length);
      length+=value.length;
      chunks.push(value);
    }
    const raw=new Uint8Array(length);
    let offset=0;
    for (const chunk of chunks) { raw.set(chunk,offset); offset+=chunk.length; }
    if (hash) {
      const actual=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",raw)),
        n=>n.toString(16).padStart(2,"0")).join("");
      check(actual===hash);
    }
    return raw;
  } finally {
    controller.abort();
    clearTimeout(deadline);
    if (reader) {
      // A stream source can return a cancellation promise that never settles.
      // Request cleanup without delaying the size/deadline failure delivered to the caller.
      try { reader.cancel().catch(()=>{}); } catch { /* It may already be released. */ }
      reader.releaseLock();
    }
  }
}
async function data(url, max, hash) {
  return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(await bytes(url,max,hash)));
}
const DATE=new Intl.DateTimeFormat("it-IT",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
/** The checks of one skill, as term and value: what it does, what it needs, until when, its fingerprint. */
function audit(rows) {
  $("audit").replaceChildren();
  for (const [term,value,cls] of rows) $("audit").append(element("dt",term),element("dd",value,cls||""));
}
function action(text, href, primary=false) {
  const node=element("a",text,primary?"action primary":"action");
  node.href=href;
  $("actions").append(node);
  return node;
}
function chips() {
  const counts=new Map();
  for (const s of index.skills) counts.set(s.category,(counts.get(s.category)||0)+1);
  // The largest first, then by name: the chips read as a menu.
  const cats=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a)||label(a).localeCompare(label(b),"it"));
  const all=[["","Tutte",index.skills.length],...cats.map(c=>[c,label(c),counts.get(c)])];
  $("chips").replaceChildren();
  for (const [id,text,n] of all) {
    const chip=element("button",text,"chip");
    chip.append(element("span",String(n),"n"));
    chip.setAttribute("aria-label",text+", "+n+" abilità");
    chip.dataset.cat=id||"all";
    chip.setAttribute("aria-pressed",String(id===category));
    chip.onclick=()=>{
      category=category===id?"":id;
      for (const other of $("chips").children) other.setAttribute("aria-pressed",String((other.dataset.cat==="all"?"":other.dataset.cat)===category));
      limit=24;
      render();
    };
    $("chips").append(chip);
  }
}
function kitCard(id, kit) {
  const members=kit.skills.map(k=>index.skills.find(s=>s.id===k));
  const text=shown(kit);
  const card=element("article","","kit");
  card.dataset.cat=members[0].category;
  const top=element("div","","kit-top");
  top.append(tile("kit"),element("span",members.length+" abilità","count"));
  const dots=element("span","","dots");
  for (const m of members.slice(0,5)) dots.append(tile(m.category));
  top.append(dots);
  const title=element("h3",text.title);
  const line=element("p",text.line);
  title.lang=line.lang=text.lang;
  const go=element("button","Vedi il kit →","go");
  go.setAttribute("aria-label","Vedi il kit "+text.title);
  card.append(top,title,line,go);
  // The whole card opens it; the button is there for the keyboard (its click reaches the card).
  card.onclick=()=>details({id,kit,members});
  return card;
}
function render() {
  const query=$("search").value.trim().toLowerCase();
  const words=query.split(/\s+/).filter(Boolean);
  const selected=index.skills.filter(s=>(!category||s.category===category) && words.every(w=>{
    const text=shown(s);
    return [text.title,text.line,s.name,s.short_desc,s.id,...s.aliases,...s.tags,label(s.category)].join(" ").toLowerCase().includes(w);
  }));
  const kitIds=Object.keys(bundles);
  $("kitbox").hidden=!(kitIds.length && !query && !category);
  $("kits").replaceChildren(...($("kitbox").hidden?[]:kitIds.map(id=>kitCard(id,bundles[id]))));
  $("listtitle").textContent=category?label(category):"Tutte le abilità";
  if ($("sort").value==="az") selected.sort((a,b)=>shown(a).title.localeCompare(shown(b).title,"it"));
  else if (!category) {
    // «In evidenza»: one of each category in turn, the largest first, so the first screen shows the whole range.
    const groups=new Map();
    for (const s of selected) { if (!groups.has(s.category)) groups.set(s.category,[]); groups.get(s.category).push(s); }
    const order=[...groups.values()].sort((a,b)=>b.length-a.length);
    selected.length=0;
    for (let i=0; order.some(g=>i<g.length); i++) for (const g of order) if (i<g.length) selected.push(g[i]);
  }
  $("count").textContent=String(selected.length);
  $("more").hidden=selected.length<=limit;
  $("notice").textContent=selected.length?"":"Nessuna abilità per «"+query+"». Prova con un’altra parola.";
  $("list").replaceChildren();
  for (const s of selected.slice(0,limit)) {
    const text=shown(s);
    const card=element("article","","card");
    card.dataset.cat=s.category;
    const head=element("div","","head");
    head.append(tile(s.category),element("span",label(s.category)+" · "+(KINDS[s.kind]||KINDS.chat),"cat"));
    const title=element("h2",text.title);
    const description=element("p",text.line);
    title.lang=description.lang=text.lang;
    const row=element("div","","row");
    const open=element("button","Aggiungi");
    open.setAttribute("aria-label","Aggiungi "+text.title);
    open.onclick=()=>details(s);
    row.append(element("code","/"+call(s)),open);
    card.append(head,title,description,row);
    $("list").append(card);
  }
}
async function loadKits() {
  const result=await data(base+"bundles.json",16384,index.bundles);
  for (const [id,kit] of Object.entries(result)) {
    check(kitName.test(id) && Array.isArray(kit.skills) && kit.skills.length>=2 && kit.skills.length<=8
      && kit.skills.every(k=>index.skills.some(s=>s.id===k)) && typeof kit.title==="string" && kit.title.length<=64
      && typeof kit.short_desc==="string" && kit.short_desc.length<=120);
  }
  bundles=result;
}
function install(id) {
  if (index.preview) return;
  action("Aggiungi a Q-P1NG","https://www.qp1ng.com/skills/install/?id="+id,true);
  action("Apri nell’app","qp1ng://skill/install?id="+id);
}
async function details(s) {
  const ticket=++epoch;
  const kit=s.kit;
  const text=shown(kit||s);
  for (const id of ["actions","qr","members","how","audit"]) $(id).replaceChildren();
  $("source").hidden=true;
  $("source").open=false;
  $("skillmd").textContent="";
  $("tile").dataset.cat=kit?"kit":s.category;
  $("detail").dataset.cat=kit?s.members[0].category:s.category;
  $("name").lang=$("description").lang=text.lang;
  $("name").textContent=text.title;
  $("kind").textContent=kit?"KIT · "+s.members.length+" ABILITÀ":label(s.category).toUpperCase()+" · "+(KINDS[s.kind]||KINDS.chat).toUpperCase();
  $("description").textContent=text.line;
  $("permission").textContent="Firmata da Q-P1NG e controllata sul telefono prima di aggiungerla. Solo testo: niente codice, niente link.";
  $("feedback").textContent="Caricamento…";
  $("detail").showModal();
  try {
    let path;
    if (kit) {
      for (const m of s.members) {
        const mt=shown(m);
        const row=element("div","","member");
        const words=element("div","");
        const b=element("b",mt.title);
        b.lang=mt.lang;
        words.append(b,element("span",mt.line));
        row.append(tile(m.category),words);
        $("members").append(row);
      }
    } else {
      const hash=index.shards[s.category];
      check(digest.test(hash));
      if (!shards.has(hash)) {
        const part=await data(base+"categories/cat-"+s.category+"-"+hash+".json",2097152,hash);
        if (shards.size>=2) shards.delete(shards.keys().next().value);
        shards.set(hash,part);
      }
      if (ticket!==epoch) return;
      const meta=shards.get(hash).find(m=>m.id===s.id&&m.version===s.version);
      check(meta?.language===index.default_language && meta.offline_ready===true && meta.required_tools.length===0);
      $("kind").textContent+=" · V"+meta.version;
      const how=$("how");
      how.append(element("b","Come si usa"),element("span","Nella chat scrivi il nome e la tua richiesta."),element("code","/"+call(s)+" …"));
      const refs=Object.keys(meta.refs||{}).length;
      audit([
        ["Versione",meta.version],
        ...(meta.aliases.length?[["Anche",meta.aliases.map(a=>"/"+a).join(", ")]]:[]),
        ["Si attiva",meta.activation==="auto"?"Da sola, quando chiedi "+meta.triggers.slice(0,6).map(t=>"«"+t+"»").join(", ")
          :"Solo quando la chiami: /"+call(s)],
        ["Cosa usa",meta.kind==="tool"?"Uno strumento di Q-P1NG, sul telefono":"Il modello di testo del telefono"],
        ["Rete","Non serve: lavora anche offline"],
        ["App","Q-P1NG build "+meta.min_app+" o successiva"],
        ["Valida fino al",DATE.format(new Date(meta.expires))],
        ["Riferimenti",refs?refs+" file di testo":"Nessuno"],
        ["Impronta SHA-256",s.sha256,"hash"]]);
      // Its instructions as they are signed: read only when asked, and shown only if they match the signed digest.
      $("source").hidden=false;
      $("source").ontoggle=async()=>{
        if (!$("source").open || $("skillmd").textContent) return;
        try {
          const raw=await bytes(base+s.id+"/"+s.version+"/SKILL.md",65536,meta.skill_md_sha256);
          if (ticket===epoch) $("skillmd").textContent=new TextDecoder("utf-8",{fatal:true}).decode(raw);
        } catch {
          if (ticket===epoch) $("skillmd").textContent="Testo non disponibile: ricarica la pagina.";
        }
      };
      path=base+s.id+"/"+s.version+"/"+s.sha256+".qskill";
    }
    $("feedback").textContent=index.preview?"Anteprima con chiavi di prova: l’app rifiuterà questi pacchetti.":
      "Si apre Q-P1NG: controlli l’abilità e la aggiungi con un tocco.";
    install(s.id);
    if (path) {
      action("Scarica .qskill",path).download=s.id+".qskill";
      const qr=element("button","QR senza rete","action");
      $("actions").append(qr);
      qr.onclick=async()=>{
        qr.disabled=true;
        try {
          const raw=await bytes(path,16384,s.sha256);
          const {svg}=await skillQr(raw);
          const image=document.createElement("img");
          image.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
          image.alt="Pacchetto senza rete di "+text.title;
          if (epoch===ticket) $("qr").replaceChildren(image);
        } catch {
          if (epoch===ticket) $("feedback").textContent="QR non disponibile: scarica il file .qskill e importalo nell’app.";
        } finally { qr.disabled=false; }
      };
    }
  } catch {
    if (ticket===epoch) $("feedback").textContent="Dettagli non disponibili. Ricarica il catalogo.";
  }
}
$("close").onclick=()=>$("detail").close();
$("detail").onclose=()=>{epoch++;$("qr").replaceChildren()};
async function init() {
  index=await data(indexPath,524288);
  check(index.spec===2 && index.default_language==="en" && typeof index.preview==="boolean" && digest.test(index.bundles)
    && Array.isArray(index.skills) && index.skills.length<=1500);
  for (const s of index.skills) check(slug.test(s.id)&&digest.test(s.sha256)&&/^[a-z]{2,18}$/.test(s.category)
    && /^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(s.version)&&s.offline_ready===true&&Array.isArray(s.tags)
    && Array.isArray(s.aliases)&&s.aliases.every(a=>slug.test(a))&&s.kind in KINDS&&typeof s.locales==="object");
  $("status").textContent=index.preview?"Anteprima":"Catalogo · "+index.version;
  try { await loadKits(); } catch { bundles={}; }
  chips();
  // The catalog in three figures, under the promises.
  const figures=[[index.skills.length,"abilità"],[Object.keys(bundles).length,"kit"],
    [new Set(index.skills.map(s=>s.category)).size,"categorie"]].filter(([n])=>n>0);
  $("stats").replaceChildren(...figures.map(([n,text])=>{
    const item=element("li","");
    item.append(element("b",String(n)),element("span",text));
    return item;
  }));
  $("stats").hidden=false;
  // The categories as a still constellation beside the title (wide screens only, decorative).
  $("constellation").replaceChildren(...[...new Set(index.skills.map(s=>s.category))].slice(0,12).map(c=>tile(c,"tile big")));
  $("search").oninput=()=>{limit=24;render()};
  $("sort").onchange=()=>{limit=24;render()};
  $("more").onclick=()=>{limit+=24;render()};
  render();
  const id=new URL(location.href).searchParams.get("id");
  if (id && bundles[id]) await details({id,kit:bundles[id],members:bundles[id].skills.map(k=>index.skills.find(s=>s.id===k))});
  else if (id) {
    const found=index.skills.find(s=>s.id===id||s.aliases.includes(id));
    if (found) await details(found);
  }
}
init().catch(()=>{ $("notice").textContent="Catalogo non disponibile. Riprova più tardi." });
