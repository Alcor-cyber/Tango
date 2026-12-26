{
const C = window.CONTENU, $ = s => document.querySelector(s), app = $('#app');
const e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const ls = { get(k){ try { return JSON.parse(localStorage.getItem('gr-'+k)) } catch { return null } }, set(k,v){ try { localStorage.setItem('gr-'+k, JSON.stringify(v)) } catch {} } };
const MODES = {
  qui:  {n:'Qui de nous deux ?', p:'Votez en secret, comparez vos versions.', c:'#ffb14d', k:'#3a0d24', t:['roux:clin','gris:oh'], vote:1},
  pref: {n:'Tu préfères ?', p:'Des dilemmes sans bonne réponse.', c:'#ff6b5e', k:'#310718', t:['gris:ouvert','roux:oh'], vote:1},
  av:   {n:'Action ou vérité', p:'Trois intensités, du doux au coquin.', c:'#c21f55', k:'#fff', t:['roux:amour']},
  souv: {n:'Album souvenirs', p:'Votre histoire, racontée à deux voix.', c:'#1f7a78', k:'#fff', t:['gris:content']},
  nuit: {n:'Minuit passé', p:'Les vraies conversations, à voix basse.', c:'#1d3557', k:'#fff', t:['roux:dodo']}
};
const NIV = ['Doux','Complice','Coquin'], CATS = ['roux','gris'], autre = k => k === 'roux' ? 'gris' : 'roux';
const D = {meta:{}, daily:{}, defis:{}, cartes:{}, parties:{}}, pret = {}, attente = {};
let S = {g:null, niv:0, d:{}, feuille:null, cm:'qui'}, moi = ls.get('moi'), son = ls.get('son') ?? true, db, etat = 'connexion', chrono, sale = false;

/* ---------- données ---------- */
const dbP = (async () => { try { return await window.claude?.use?.('db') ?? null } catch { return null } })();
const garde = () => ls.set('data', D);
dbP.then(x => {
  db = x;
  if (!db) { const v = ls.get('data'); for (const c in D) { D[c] = {...(v?.[c]), ...D[c]}; pret[c] = 1 } etat = 'local'; garde(); return rendu(); }
  etat = 'ok';
  for (const c in D) db.collection(c).onSnapshot(s => {
    const n = {}; s.docs.forEach(d => n[d.id] = d.data());
    for (const k in attente) { const [a, id] = k.split('/'); if (a === c) attente[k] ? n[id] = attente[k] : delete n[id]; }
    D[c] = n; if (!s.metadata?.fromCache) pret[c] = 1; doux();
  }, () => { etat = 'erreur'; doux(); });
});
setTimeout(() => { if (etat === 'connexion') { etat = 'lent'; doux(); } }, 10000);
async function ecrit(c, id, v) {
  const k = c+'/'+id; attente[k] = v; v ? D[c][id] = v : delete D[c][id];
  const b = await dbP;
  if (!b) { delete attente[k]; return garde(); }
  try { await (v ? b.doc(k).set(v) : b.doc(k).delete()); }
  catch { toast("Non enregistré : ce compte doit pouvoir modifier la page."); }
  if (attente[k] === v) delete attente[k];
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const nom = k => D.meta.couple?.[k]?.trim() || (k === 'roux' ? 'Roux' : 'Gris');
const jourS = (n = 0) => { const d = new Date(); d.setDate(d.getDate() - n); return [d.getFullYear(), d.getMonth()+1, d.getDate()].map(x => String(x).padStart(2,'0')).join('-') };
const qJour = s => { const [a,m,j] = s.split('-').map(Number); return C.jour[Math.floor(Date.UTC(a,m-1,j)/864e5) % C.jour.length] };
const rep = (s, k) => D.daily[s+'_'+k];
const complet = s => rep(s,'roux') && rep(s,'gris');
const serie = () => { let n = 0, i = complet(jourS()) ? 0 : 1; while (complet(jourS(i++))) n++; return n };
const dateF = t => new Date(t).toLocaleDateString('fr-FR', {day:'numeric', month:'long'});
const recus = () => Object.entries(D.defis).filter(([,d]) => moi && d.de !== moi && ['envoye','accepte'].includes(d.s));

/* ---------- son et effets ---------- */
let ac;
function note(...fs) {
  if (!son) return;
  try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    fs.forEach((f,i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i*.09; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.13,t+.015); g.gain.exponentialRampToValueAtTime(.0001,t+.32); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+.35); });
  } catch {}
}
function ronron() {
  if (!son) return; note();
  try { const t = ac.currentTime, o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = 52; l.frequency.value = 23; lg.gain.value = .12; f.type = 'lowpass'; f.frequency.value = 340;
    g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.16,t+.2); g.gain.linearRampToValueAtTime(.0001,t+1.5);
    l.connect(lg).connect(g.gain); o.connect(f).connect(g).connect(ac.destination); o.start(t); l.start(t); o.stop(t+1.5); l.stop(t+1.5);
  } catch {}
}
function coeurs(x = innerWidth/2, y = innerHeight/2, n = 16) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div'); d.className = 'coeur'; d.style.cssText = `left:${x-13}px;top:${y-13}px`;
    d.innerHTML = `<svg viewBox="-14 -14 28 26"><path d="${COEUR}" fill="${['#ff9a45','#ff6b5e','#fff','#c9d3e0'][i%4]}"/></svg>`; document.body.append(d);
    const a = Math.random()*6.28, r = 60+Math.random()*170;
    d.animate([{transform:'scale(.2)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-60}px) scale(${.6+Math.random()}) rotate(${Math.random()*90-45}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.1}px,${Math.sin(a)*r+110}px) scale(.4)`,opacity:0}],{duration:1100+Math.random()*700,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish = () => d.remove();
  }
}
let tt, annule;
function toast(m, undo) { annule = undo; const t = $('#toast'); t.innerHTML = e(m) + (undo ? ' <button class="txt" data-a="annule">Annuler</button>' : ''); t.className = 'on'; clearTimeout(tt); tt = setTimeout(() => t.className = '', undo ? 6000 : 3200); }

/* ---------- parties ---------- */
const melange = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random()*i-- | 0; [a[i],a[j]] = [a[j],a[i]] } return a };
const perso = m => Object.values(D.cartes).filter(c => c.m === m).map(c => c.t);
function lance(m) {
  const g = {m, i:0, v:[], un:Math.random() < .5 ? 'roux' : 'gris', acc:0, fait:0, id:uid()};
  if (m === 'av') { g.niv = S.niv; const melN = (k) => [...melange([...perso(k), ...C[k][g.niv]]), ...(g.niv ? melange(C[k][g.niv-1]) : [])]; g.a = melN('a'); g.v2 = melN('v'); g.n = 10; g.type = null; }
  else { g.deck = melange([...perso(m), ...C[m]]).slice(0, 10); g.n = g.deck.length; }
  S.g = g; S.feuille = null; note(392,523,659); rendu(); scrollTo(0,0);
}
const tour = g => (g.i % 2 ? autre(g.un) : g.un);
function suite() {
  stopC(); const g = S.g; g.i++; g.v = []; g.type = null; note(440);
  if (g.i >= g.n) { g.fin = 1; sauve(); note(523,659,784,1047); setTimeout(coeurs, 150); }
  rendu();
}
function sauve() { const g = S.g; if (!g.ecrit && g.i) { g.ecrit = 1; ecrit('parties', g.id, {m:g.m, n:g.i, acc:g.acc, fait:g.fait, at:Date.now()}); } }
const parse = t => { const m = /^(.*?)\s*@(\d+)$/s.exec(t); return m ? [m[1], +m[2]] : [t, 0] };
function stopC() { clearInterval(chrono); chrono = null; }

/* ---------- vues ---------- */
const tt2 = a => `<div class="tt">${a.map(x => buste(...x.split(':'))).join('')}</div>`;
const croix = '<svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l12 12M15 3 3 15"/></svg>';
const seg = (a, v, l) => `<div class="seg" role="group" aria-label="${l}">${NIV.map((n,i) => `<button data-a="${a}" data-v="${i}" aria-pressed="${v===i}">${n}</button>`).join('')}</div>`;
const statut = () => ({connexion:'Connexion à votre espace…', lent:'La connexion tarde. Vous pouvez déjà jouer.', local:"Mode hors ligne : tout reste sur ce téléphone, rien n'est partagé.", erreur:"Votre espace commun est inaccessible. Rechargez la page pour réessayer."})[etat] || '';
const telephone = () => `<section class="panneau"><h2>Qui tient ce téléphone ?</h2><p class="m" style="margin:8px 0 18px">À choisir une fois par appareil.</p><div class="tel">${CATS.map(k => `<button class="${k==='roux'?'R':'G'}" data-a="moi" data-v="${k}" aria-pressed="${moi===k}">${buste(k, moi===k?'content':'ouvert')}${e(nom(k))}</button>`).join('')}</div></section>`;

function vJouer() {
  const j = jourS(), r = recus(), ma = moi && rep(j, moi), sa = moi && rep(j, autre(moi));
  return `<header class="hero"><div class="t"><h1>Gris et Roux</h1><p>Le jeu des couples qui ronronnent encore</p></div><div class="l">${toits()}</div></header>
  <div class="w"><div class="duo"><section class="panneau carteJ"><p class="m"><b>Question du jour</b></p><p class="q">${e(qJour(j))}</p><a class="b" href="#du-jour">${ma && sa ? 'Lire vos réponses' : ma ? 'Voir ma réponse' : 'Répondre'}</a></section>
  <section class="panneau"><h3>${r.length ? (r.length > 1 ? r.length+' défis vous attendent' : 'Un défi vous attend') : 'Aucun défi en attente'}</h3><p class="m" style="margin:10px 0 20px">${r.length ? e(parse(r[0][1].t)[0]) : 'Profitez-en pour en lancer un.'}</p><a class="b s" href="#defis">${r.length ? 'Voir' : 'Lancer un défi'}</a></section></div>
  <h2 class="sec">À quoi joue-t-on ?</h2><div class="modes">${Object.entries(MODES).map(([k,m]) => `<button class="mode" style="--c:${m.c};--k:${m.k}" data-a="${k==='av'?'ouvreAv':'lance'}" data-v="${k}"><h3>${m.n}</h3><p>${m.p}</p>${tt2(m.t)}</button>`).join('')}</div>
  <p class="m sm" style="margin-top:26px">Réservé aux adultes. Passer une carte est toujours permis, sans justification.</p></div>`;
}
function vJeu() {
  const g = S.g, m = MODES[g.m]; let guet, carte, bas = '';
  if (g.fin) {
    const pc = Math.round(g.acc/g.n*100);
    guet = CATS.map(k => buste(k, 'amour')).join('');
    carte = m.vote ? `<p class="q">${g.acc} accord${g.acc>1?'s':''} sur ${g.n}</p><p>${pc >= 70 ? 'Deux chats, une seule paire de moustaches.' : pc >= 40 ? 'Assez d’accords pour vivre ensemble, assez de désaccords pour ne pas s’ennuyer.' : 'Vous vivez manifestement deux histoires différentes. Charmant.'}</p>` : `<p class="q">Partie terminée</p><p>${g.fait} carte${g.fait>1?'s':''} relevée${g.fait>1?'s':''} sur ${g.n}. L'honneur félin est sauf.</p>`;
    bas = `<div class="row"><button class="b" data-a="lance" data-v="${g.m}">Rejouer</button><button class="b s" data-a="quitte">Terminer</button></div>`;
  } else if (m.vote) {
    const t = g.deck[g.i], ab = t.split(' / '), pr = tour(g), se = autre(pr), n = g.v.length, qui = n ? se : pr;
    const lib = v => g.m === 'qui' ? nom(v) : ab[v];
    if (n === 2) {
      const ok = g.v[0] === g.v[1]; guet = CATS.map(k => buste(k, ok ? 'content' : 'oh')).join('');
      carte = `<p class="qui">${ok ? 'Accord parfait' : 'Versions divergentes'}</p><p class="q">${g.m==='qui' ? e(t) : ok ? e(lib(g.v[0])) : 'Expliquez-vous.'}</p><div class="choix">${[pr,se].map((k,i) => `<div>${buste(k)}<b>${e(nom(k))}</b><br>${e(lib(g.v[i]))}</div>`).join('')}</div>`;
      bas = `<button class="b" data-a="suite">Carte suivante</button>`;
    } else if (n === 1 && !g.passe) {
      guet = buste(se, 'dodo'); carte = `<p class="q">Passez le téléphone à ${e(nom(se))}</p><p>Le premier vote est caché. On ne souffle pas.</p>`; bas = `<button class="b" data-a="passe">C'est moi, ${e(nom(se))}</button>`;
    } else {
      guet = buste(qui); carte = `<p class="qui">${e(nom(qui))} vote</p><p class="q">${g.m==='qui' ? e(t) : 'Tu préfères…'}</p>`;
      bas = `<div class="choix">${g.m==='qui' ? CATS.map(k => `<button class="${k==='roux'?'R':'G'}" data-a="vote" data-v="${k}">${buste(k)}${e(nom(k))}</button>`).join('') : ab.map((x,i) => `<button data-a="vote" data-v="${i}">${e(x)}</button>`).join('')}</div>`;
    }
  } else if (g.m === 'av' && !g.type) {
    const k = tour(g); guet = buste(k, 'clin'); carte = `<p class="qui">Au tour de ${e(nom(k))}</p><p class="q">Action ou vérité ?</p>`;
    bas = `<div class="choix"><button class="R" data-a="type" data-v="a">Action</button><button class="G" data-a="type" data-v="v">Vérité</button></div>`;
  } else {
    const k = tour(g), [t, s] = parse(g.m === 'av' ? g.cur : g.deck[g.i]);
    guet = buste(k, g.m==='nuit' ? 'dodo' : g.m==='souv' ? 'content' : g.type==='a' ? 'amour' : 'oh');
    carte = `<p class="qui">${g.m==='av' ? (g.type==='a'?'Action':'Vérité')+' pour '+e(nom(k)) : e(nom(k))+' commence'}</p><p class="q">${e(t)}</p>${s ? `<button class="b" data-a="chrono" data-v="${s}"><span id="ch">Lancer ${s} s</span></button>` : ''}`;
    bas = `<div class="row"><button class="b s" data-a="suite">Passer</button><button class="b" data-a="fait">C'est fait</button></div>`;
  }
  return `<div class="jeu" style="--c:${m.c};--k:${m.k}"><div class="haut"><button class="rond" data-a="quitte" aria-label="Quitter la partie">${croix}</button><div class="barre"><b style="width:${g.i/g.n*100}%"></b></div><b>${Math.min(g.i+1,g.n)}/${g.n}</b></div>
  <div class="scene"><div class="pile"><div class="guet ${guet.split('<svg class').length>2?'deux':''}">${guet}</div><div class="carte" ${!g.fin && !m.vote && (g.type || g.m!=='av') ? 'data-glisse' : ''}>${carte}</div></div>${bas}</div></div>`;
}
function vJour() {
  const j = jourS(), a = moi && rep(j, moi), b = moi && rep(j, autre(moi)), lui = moi && e(nom(autre(moi)));
  const passe = Object.keys(D.daily).map(k => k.slice(0,10)).filter((x,i,t) => x < j && t.indexOf(x) === i && complet(x)).sort().reverse().slice(0,30);
  const bul = (s,k) => `<div class="bulle">${buste(k,'content')}<div>${e(rep(s,k).t)}</div></div>`;
  return `<div class="w page"><section class="bandeau"><p style="margin:0 0 10px"><b>Question du ${dateF(Date.now())}</b></p><h1 class="q">${e(qJour(j))}</h1>${tt2(['roux:ouvert','gris:ouvert'])}</section>
  ${!moi ? telephone() : a && !S.edit ? `<section class="panneau"><div style="display:grid;gap:14px">${bul(j,moi)}${b ? bul(j,autre(moi)) : `<p class="m">La réponse de ${lui} apparaîtra ici dès son envoi.</p>`}</div>${b ? '' : '<button class="txt" data-a="edit">Modifier ma réponse</button>'}</section>`
  : `<section class="panneau"><label for="rj">Réponse de ${e(nom(moi))}</label><textarea id="rj" maxlength="1500" placeholder="Quelques mots suffisent"></textarea><p class="m sm" style="margin:8px 0 16px">${b ? `${lui} a déjà répondu. Répondez pour lire.` : `${lui} ne la verra qu'après avoir répondu.`}</p><button class="b" data-a="repond">Envoyer ma réponse</button></section>`}
  ${passe.length ? `<h2 class="sec">Vos réponses passées</h2>${passe.map(s => `<section class="panneau"><p class="m sm">${dateF(s+'T12:00')}</p><h3 style="margin:4px 0 16px">${e(qJour(s))}</h3><div style="display:grid;gap:12px">${bul(s,'roux')}${bul(s,'gris')}</div></section>`).join('')}` : ''}</div>`;
}
function vDefis() {
  const tete = `<section class="bandeau"><h1>Défis à distance</h1><p>Lancez un défi depuis votre téléphone, il attend l'autre sur le sien.</p>${tt2(['roux:clin'])}</section>`;
  if (!moi) return `<div class="w page">${tete}${telephone()}</div>`;
  const l = Object.entries(D.defis).sort((a,b) => b[1].at - a[1].at), r = recus(), env = l.filter(([,d]) => d.de===moi && ['envoye','accepte'].includes(d.s)), fini = l.filter(([,d]) => ['fait','refuse'].includes(d.s)).slice(0,20);
  const li = ([id,d], act) => `<div class="li">${buste(d.de, d.s==='fait'?'content':'ouvert')}<div><b>${e(d.t)}</b><p class="m sm">${NIV[d.niv]}, ${dateF(d.at)}${d.de===moi || !act ? ', '+({envoye:'pas encore ouvert',accepte:'accepté, en cours',fait:'relevé',refuse:'passé'})[d.s] : ''}</p>${act ? `<div class="row" style="margin-top:10px">${act(id,d)}</div>` : ''}</div></div>`;
  return `<div class="w page">${tete}${r.length ? `<section class="panneau"><h2>Pour vous</h2>${r.map(x => li(x, (id,d) => d.s==='envoye' ? `<button class="b" data-a="defi" data-v="${id}:accepte">Relever</button><button class="b s" data-a="defi" data-v="${id}:refuse">Passer</button>` : `<button class="b" data-a="defi" data-v="${id}:fait">C'est fait</button>`)).join('')}</section>` : ''}
  <section class="panneau"><h2 style="margin-bottom:18px">Défier ${e(nom(autre(moi)))}</h2>${seg('niv',S.niv,'Intensité')}<div style="margin:18px 0"><label for="df">Votre défi</label><textarea id="df" maxlength="400" placeholder="Écrivez le vôtre ou piochez une idée"></textarea></div><div class="row"><button class="b" data-a="envoie">Envoyer le défi</button><button class="b s" data-a="idee">Piocher une idée</button></div></section>
  <div class="g2"><section class="panneau"><h3>En attente chez ${e(nom(autre(moi)))}</h3>${env.map(x => li(x, id => `<button class="txt" data-a="retire" data-v="${id}">Retirer</button>`)).join('') || '<p class="m" style="margin-top:10px">Rien en cours.</p>'}</section>
  <section class="panneau"><h3>Historique</h3>${fini.map(x => li(x)).join('') || '<p class="m" style="margin-top:10px">Les défis terminés viendront ici.</p>'}</section></div></div>`;
}
function vNous() {
  const p = Object.values(D.parties), vo = p.filter(x => MODES[x.m]?.vote), nv = vo.reduce((s,x) => s+x.n, 0), pc = nv ? Math.round(vo.reduce((s,x) => s+x.acc, 0)/nv*100) : null;
  const max = Math.max(1, ...Object.keys(MODES).map(m => p.filter(x => x.m===m).reduce((s,x) => s+x.n, 0)));
  const dep = D.meta.couple?.depuis, jours = dep ? Math.floor((Date.parse(jourS()+'T12:00')-Date.parse(dep+'T12:00'))/864e5) : -1;
  const types = {qui:'Qui de nous deux', pref:'Tu préfères', a:'Action', v:'Vérité', souv:'Souvenir', nuit:'Minuit'};
  const mes = Object.entries(D.cartes).sort((a,b) => b[1].at-a[1].at);
  return `<div class="w page"><section class="bandeau"><h1>${e(nom('roux'))} et ${e(nom('gris'))}</h1><p>${jours >= 0 ? `Ensemble depuis ${jours.toLocaleString('fr-FR')} jour${jours>1?'s':''}` : 'Votre histoire en chiffres'}</p>${tt2(['roux:amour','gris:amour'])}</section>
  ${statut() ? `<p class="m">${statut()}</p>` : ''}
  <section class="panneau nb"><div><b>${pc===null ? '–' : pc+' %'}</b>d'accord aux votes</div><div><b>${serie()}</b>jour${serie()>1?'s':''} de suite</div><div><b>${Object.values(D.defis).filter(d => d.s==='fait').length}</b>défis relevés</div></section>
  <section class="panneau"><h2 style="margin-bottom:16px">Cartes jouées</h2>${Object.entries(MODES).map(([k,m]) => { const n = p.filter(x => x.m===k).reduce((s,x) => s+x.n, 0); return `<div style="margin-top:14px"><div class="row sp"><b>${m.n}</b><span>${n}</span></div><div class="jauge"><b style="width:${n/max*100}%"></b></div></div>` }).join('')}</section>
  <section class="panneau"><h2>Vos propres cartes</h2><p class="m" style="margin:8px 0 16px">Elles se glissent dans les parties, parmi les autres.</p><div class="row" role="group" aria-label="Type de carte">${Object.entries(types).map(([k,n]) => `<button class="b ${S.cm===k?'':'s'}" data-a="cm" data-v="${k}" aria-pressed="${S.cm===k}">${n}</button>`).join('')}</div>
  <div style="margin:18px 0"><label for="c1">${S.cm==='pref'?'Premier choix':'Texte de la carte'}</label><input id="c1" maxlength="200">${S.cm==='pref'?'<label for="c2" style="margin-top:12px">Second choix</label><input id="c2" maxlength="200">':''}</div><button class="b" data-a="ajoute">Ajouter la carte</button>
  ${mes.length ? `<div style="margin-top:20px">${mes.map(([id,c]) => `<div class="li"><div><b>${e(c.t)}</b><p class="m sm">${types[c.m]||''}</p></div><button class="txt" data-a="jette" data-v="${id}">Retirer</button></div>`).join('')}</div>` : ''}</section>
  <div class="g2">${telephone()}<section class="panneau"><h2 style="margin-bottom:16px">Vos noms</h2>${pret.meta ? `<label for="nr">Le chat roux</label><input id="nr" maxlength="24"><label for="ng" style="margin-top:12px">Le chat gris</label><input id="ng" maxlength="24"><label for="nd" style="margin-top:12px">Ensemble depuis le</label><input id="nd" type="date" max="${jourS()}"><div class="row" style="margin-top:18px"><button class="b" data-a="noms">Enregistrer</button><button class="b s" data-a="son" aria-pressed="${son}">Sons : ${son?'oui':'non'}</button></div>` : `<p class="m">${statut()||'Chargement…'}</p>`}</section></div></div>`;
}
const feuille = () => S.feuille === 'av' ? `<div class="feuille" data-a="ferme"><div role="dialog" aria-modal="true" aria-label="Action ou vérité"><div class="row sp"><h2>Quelle intensité ?</h2><button class="rond" data-a="ferme" aria-label="Fermer">${croix}</button></div>${seg('niv',S.niv,'Intensité')}<p class="m">${['Rires, tendresse et un peu de ridicule.','Plus proche, plus joueur, plus sincère.','La température monte. Chacun reste libre de passer.'][S.niv]}</p><button class="b" data-a="lance" data-v="av">Commencer</button></div></div>` : '';

const VUES = {jouer:vJouer, 'du-jour':vJour, defis:vDefis, nous:vNous}, page = () => VUES[location.hash.slice(1)] ? location.hash.slice(1) : 'jouer';
let cle = '';
function rendu() {
  sale = false; if (chrono) return void (sale = true);
  const k = S.g ? [S.g.id, S.g.i, S.g.v.length, S.g.passe, S.g.type, S.g.fin].join() : page();
  app.className = k === cle ? 'calme' : ''; cle = k;
  const f = document.activeElement?.id;
  app.innerHTML = (S.g ? vJeu() : VUES[page()]()) + feuille();
  app.style.paddingBottom = S.g ? 0 : '';
  const n = recus().length, nav = $('#nav'); nav.hidden = !!S.g; nav.style.display = S.g ? 'none' : '';
  nav.innerHTML = [['jouer','Jouer'],['du-jour','Du jour'],['defis','Défis'],['nous','Nous']].map(([h,t]) => `<a href="#${h}" ${page()===h?'aria-current="page"':''}>${t}${h==='defis'&&n?`<i aria-label="${n} en attente">${n}</i>`:''}</a>`).join('');
  const co = D.meta.couple || {}, def = {nr:co.roux, ng:co.gris, nd:co.depuis};
  app.querySelectorAll('input,textarea').forEach(x => x.value = S.d[x.id] ?? def[x.id] ?? '');
  if (f) document.getElementById(f)?.focus({preventScroll:true});
}
const saisie = () => app.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
function doux() { saisie() || glisse ? sale = true : rendu(); }

/* ---------- actions ---------- */
const val = i => (S.d[i] ?? document.getElementById(i)?.value ?? '').trim();
const A = {
  caresse(v, ev, el) { ronron(); coeurs(ev.clientX, ev.clientY, 9); const t = el.querySelector('.souffle'); el.innerHTML = chat(v,'content'); setTimeout(() => { if (el.isConnected) el.innerHTML = chat(v,'ouvert') }, 1700); return 1 },
  ouvreAv() { S.feuille = 'av'; note(392) }, ferme() { S.feuille = null },
  lance(v) { lance(v); return 1 }, suite() { suite(); return 1 },
  fait(v, ev) { S.g.fait++; coeurs(innerWidth/2, innerHeight*.45, 10); suite(); return 1 },
  vote(v) { const g = S.g; g.v.push(v); g.passe = 0; note(494); if (g.v.length === 2) { if (g.v[0] === g.v[1]) { g.acc++; note(523,659,784); coeurs(innerWidth/2, innerHeight*.4) } else note(330,262) } },
  passe() { S.g.passe = 1 },
  type(v) { const g = S.g; g.type = v; g.cur = (v === 'a' ? g.a : g.v2).shift() || C[v][g.niv][0]; note(392,587) },
  chrono(v) { if (chrono) return 1; let n = +v; const x = $('#ch'); x.className = 'chrono'; x.textContent = n; note(523);
    chrono = setInterval(() => { x.textContent = --n; if (n <= 0) { stopC(); x.className = ''; x.textContent = 'Terminé'; note(784,784,1047); if (sale) rendu(); } }, 1000); return 1 },
  quitte() { stopC(); if (!S.g.fin) sauve(); S.g = null; scrollTo(0,0) },
  moi(v) { moi = v; ls.set('moi', v); S.edit = 0; delete S.d.rj; ronron() },
  edit() { S.edit = 1; S.d.rj = rep(jourS(), moi).t },
  repond() { const t = val('rj'); if (!t) return toast('Quelques mots, tout de même.'), 1; ecrit('daily', jourS()+'_'+moi, {t, at:Date.now()}); delete S.d.rj; S.edit = 0; note(523,659,784); if (complet(jourS())) coeurs() },
  niv(v) { S.niv = +v; note(392 + v*98) },
  idee() { const l = C.defi[S.niv].filter(x => x !== S.d.df); S.d.df = l[Math.random()*l.length | 0]; note(587) },
  envoie() { const t = val('df'); if (!t) return toast("Il manque le défi."), 1; ecrit('defis', uid(), {de:moi, t, niv:S.niv, s:'envoye', at:Date.now()}); delete S.d.df; note(523,784); coeurs(); toast('Défi envoyé à ' + nom(autre(moi))) },
  defi(v) { const [id,s] = v.split(':'), d = D.defis[id]; if (!d) return; ecrit('defis', id, {...d, s, maj:Date.now()}); if (s === 'fait') { coeurs(); note(523,659,784,1047) } else note(440) },
  retire(id) { const d = D.defis[id]; ecrit('defis', id, null); toast('Défi retiré', () => ecrit('defis', id, d)) },
  cm(v) { S.cm = v },
  ajoute() { const a = val('c1').replaceAll(' / ', ' ou '), b = val('c2').replaceAll(' / ', ' ou '); if (!a || (S.cm === 'pref' && !b)) return toast('La carte est incomplète.'), 1; ecrit('cartes', uid(), {m:S.cm, t:S.cm === 'pref' ? a+' / '+b : a, at:Date.now()}); delete S.d.c1; delete S.d.c2; note(523,659); toast('Carte ajoutée') },
  jette(id) { const c = D.cartes[id]; ecrit('cartes', id, null); toast('Carte retirée', () => ecrit('cartes', id, c)) },
  noms() { ecrit('meta','couple',{roux:val('nr'), gris:val('ng'), depuis:val('nd')}); ['nr','ng','nd'].forEach(k => delete S.d[k]); toast('Noms enregistrés'); note(523,659) },
  son() { son = !son; ls.set('son', son); note(523) },
  annule() { annule?.(); $('#toast').className = '' }
};
document.addEventListener('click', ev => {
  const el = ev.target.closest?.('[data-a]'); if (!el) return;
  if (el.classList.contains('feuille') && ev.target !== el) return;
  document.activeElement?.blur?.(); if (!A[el.dataset.a](el.dataset.v, ev, el)) rendu();
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && S.feuille) { S.feuille = null; rendu() } });
app.addEventListener('input', ev => { S.d[ev.target.id] = ev.target.value; window.claude?.hot?.snapshot(() => S) });
app.addEventListener('focusout', () => setTimeout(() => { if (sale && !saisie()) rendu() }, 300));
addEventListener('hashchange', () => { if (S.g) { stopC(); if (!S.g.fin) sauve(); S.g = null } S.feuille = null; rendu(); scrollTo(0,0) });

/* cartes à glisser : droite = fait, gauche = passer */
let glisse = null;
app.addEventListener('pointerdown', ev => { const c = ev.target.closest('[data-glisse]'); if (c && !ev.target.closest('button')) glisse = {c, x:ev.clientX, dx:0} });
addEventListener('pointermove', ev => {
  if (glisse) { glisse.dx = ev.clientX - glisse.x; glisse.c.style.animation = 'none'; glisse.c.style.transform = `translateX(${glisse.dx}px) rotate(${glisse.dx/22}deg)`; return }
  if (ev.pointerType !== 'mouse' || page() !== 'jouer' || S.g) return;
  const x = ev.clientX/innerWidth-.5, y = ev.clientY/innerHeight-.5;
  app.querySelectorAll('.hero [data-p]').forEach(g => g.setAttribute('transform', `translate(${-x*g.dataset.p*2} ${-y*g.dataset.p})`));
  app.querySelectorAll('.hero .pup').forEach(p => p.setAttribute('transform', `translate(${x*9} ${y*7})`));
});
const lache = ev => { if (!glisse) return; const {c, dx} = glisse; glisse = null; if (ev.type === 'pointerup' && Math.abs(dx) > 95) dx > 0 ? A.fait() : suite(); else { c.style.transition = 'transform .25s'; c.style.transform = ''; if (sale) setTimeout(rendu, 260) } };
addEventListener('pointerup', lache); addEventListener('pointercancel', lache);

const hot = window.claude?.hot;
hot?.snapshot(() => S);
const go = d => { if (d?.d) S = {...S, ...d}; rendu() };
hot?.ready ? hot.ready(go) : go(hot?.data);
}
