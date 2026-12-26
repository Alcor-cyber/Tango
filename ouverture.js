// Parcours d'ouverture : questions, présentation, portrait du duo, première réponse, invitation.
const LIEN = 'https://claude.ai/artifact/KS7qwGDi557aY2dpPLrBA8';
const IC = {
  etincelle:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', coeur:'M12 20C2 13 4 5 9 5q2 0 3 3 1-3 3-3c5 0 7 8-3 15z', maison:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  anneaux:'M9 9a5.5 5.5 0 1 0 .1 0M15 9a5.5 5.5 0 1 0 .1 0M9 9 7 5h4z', bulle:'M4 5h16v11h-9l-4 4v-4H4zM8 10h8', lien:'M10 14a4 4 0 0 1 0-5l3-3a4 4 0 0 1 5 5l-2 2M14 10a4 4 0 0 1 0 5l-3 3a4 4 0 0 1-5-5l2-2',
  flamme:'M12 3c1 5 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 3 4 2-2 2-5 1-9z', eclaircie:'M8 8a5 5 0 1 1 8 5M13 2v1M20 5l-1 1M22 11h-1M6 20a4 4 0 0 1 0-7 5 5 0 0 1 9 0 3.500 3.500 0 0 1 1 7z',
  eclair:'M13 3 5 14h6l-1 7 8-11h-6z', pousse:'M12 21v-9M12 13C5 13 4 8 4 6c5 0 8 2 8 7zM12 11c0-5 4-6 8-6 0 4-3 7-8 7', lune:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11z', cycle:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',
  ballon:'M12 3a6 6.500 0 0 1 0 13 6 6.500 0 0 1 0-13zM11 16h2l1 2h-4zM12 18q2 1 0 4', photo:'M4 7h4l2-3h4l2 3h4v12H4zM12 9.500a3.500 3.500 0 1 0 .1 0'
};
const icone = k => `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${`<path d="${IC[k]}"/>`}</svg></span>`;
const CHOIX = {
  stade: {k:'Vous deux', t:n => `${n}, où en est votre histoire ?`, p:"Pour vous proposer de quoi commencer au bon endroit.", o:[['debut','etincelle',"C'est tout nouveau",'Moins de 6 mois'],['pose','coeur','On a pris nos marques','Entre 6 mois et 2 ans'],['toit','maison','On partage le même toit','Et la même couverture'],['long','anneaux','On se connaît par cœur','Ensemble de longue date']], c:['ouvert','ouvert']},
  envie: {k:'Ce qui compte', t:n => `Qu'as-tu envie de nourrir entre vous, ${n} ?`, p:"Ta réponse décide des jeux mis en avant.", o:[['comprendre','bulle','Mieux se comprendre'],['lien','lien','Se sentir plus proches'],['desir','flamme','Rallumer le désir'],['calme','eclaircie','Apaiser les tensions']], c:['content','amour']},
  temps: {k:'Votre rythme', t:() => 'Combien de temps pour vous deux ?', p:"On ajuste la longueur des parties.", o:[['court','eclair','5 minutes','6 cartes par partie'],['moyen','pousse','10 à 15 minutes','10 cartes par partie'],['long','lune','20 à 30 minutes','16 cartes par partie'],['libre','cycle','Ça dépend des jours','10 cartes, à quitter quand on veut']], c:['dodo']},
  mom: {k:'Vos moments', t:n => `${n}, quels moments te font envie ?`, p:'Choisis celui qui vous ressemble le plus.', o:[['leger','ballon','Rire et se taquiner'],['conv','bulle','Parler pour de vrai'],['desir','flamme','Faire monter la température'],['souv','photo','Se raconter nos souvenirs']], c:['content','content'], note:1}
};
const JEU_MOM = {leger:'qui', conv:'nuit', desir:'av', souv:'souv'}, JEU_ENVIE = {comprendre:'nuit', lien:'souv', desir:'av', calme:'pref'};
const TITRE = {leger:'Les espiègles', conv:'Les noctambules', desir:'Les incandescents', souv:'Les conteurs'};
const PREMIER = {debut:"Chacun son tour, dites ce qui vous a surpris chez l'autre.", pose:"Chacun son tour, avouez une manie de l'autre que vous adorez.", toit:"Chacun son tour, remerciez l'autre pour un geste que personne ne remarque.", long:"Chacun son tour, racontez un souvenir que l'autre a peut-être oublié."};
const TEMPS = {court:'5 minutes', moyen:'10 à 15 minutes', long:'20 à 30 minutes', libre:'Selon les jours'};
const ETAPES = ['accueil','nom','stade','envie','temps','mom','jour','jeux','prepare','pret','autre','portrait','question','invite'];

const chatPlein = (k, h, cote = 1) => `<svg viewBox="-46 0 292 270" aria-hidden="true"><ellipse cx="100" cy="258" rx="92" ry="9" fill="#0005"/><g ${cote < 0 ? 'transform="matrix(-1 0 0 1 200 0)"' : ''}><path d="M50 244C-20 256-34 205-22 178" fill="none" stroke="${ROBE[k].b}" stroke-width="21" stroke-linecap="round"/><path d="M-22 178l-1 9" stroke="${ROBE[k].l}" stroke-width="21" stroke-linecap="round"/></g>${chat(k, h)}</svg>`;
const duoSvg = (h1, h2, extra = '') => `<svg viewBox="-40 -14 440 286" aria-hidden="true"><ellipse cx="180" cy="258" rx="190" ry="9" fill="#0005"/><path d="M50 244C-14 254-28 205-18 178" fill="none" stroke="#f28a35" stroke-width="20" stroke-linecap="round"/><path d="M310 244C374 254 388 205 378 178" fill="none" stroke="#8b99ad" stroke-width="20" stroke-linecap="round"/>${chat('roux', h1)}<g transform="translate(160 0)">${chat('gris', h2)}</g>${extra}</svg>`;
const NOTES = '<g class="note" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"><path d="M176 40V12l18-5v26"/><circle cx="171" cy="41" r="5" fill="#ffd166"/><circle cx="189" cy="34" r="5" fill="#ffd166"/></g>';
const GROSCOEUR = `<g class="note"><path d="${COEUR}" transform="translate(180 170) scale(2.500)" fill="#ff4f6d" stroke="#fff" stroke-width="1.200"/></g>`;

function ciel() {
  const mk = (n, w, h0, f, fen) => { let s = ''; for (let i = 0; i < n; i++) { const x = i*w, y = 300 - h0 - (i*47)%62; s += `<path d="M${x} 300V${y}l14-24h${w-26}l14 24V300Z" fill="${f}"/><path d="M${x+w*.58} ${y-20}v-${24+(i*13)%16}h18v50Z" fill="${f}"/>`; if (fen && i%2) s += `<rect x="${x+24}" y="${y+22}" width="11" height="16" rx="2" fill="#ffd27a"/><rect x="${x+w-46}" y="${y+22}" width="11" height="16" rx="2" fill="#ffd27a" opacity="${i%3?1:.35}"/>`; } return s; };
  let et = ''; for (let i = 0; i < 70; i++) et += `<circle ${i%5?'':'class="et"'} cx="${(i*397)%2400}" cy="${(i*173)%300}" r="${1+i%3*.6}" fill="#ffe6c9" opacity="${.35+i%4*.15}"/>`;
  return `<div class="cl" data-v="16"><svg viewBox="0 0 2400 300">${et}</svg></div><div class="cl lune" data-v="34"><svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="44" fill="#fff3d6" opacity=".15"/><circle cx="45" cy="45" r="33" fill="#ffe9c0"/><circle cx="34" cy="38" r="5" fill="#f3c98f"/><circle cx="55" cy="55" r="7" fill="#f3c98f"/></svg></div>
  <div class="cl bas" data-v="46"><svg viewBox="0 0 2400 300">${mk(23,106,96,'#7d2447')}</svg></div><div class="cl bas" data-v="84"><svg viewBox="0 0 2400 300">${mk(17,142,30,'#571a39',1)}</svg></div><div class="sol"></div>`;
}
