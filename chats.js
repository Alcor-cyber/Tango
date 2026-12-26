// Les deux mascottes, dessinées en SVG. Humeurs : ouvert, content, clin, dodo, oh, amour.
const ROBE = {
  gris: {b:'#8b99ad', l:'#c9d3e0', d:'#5a667a', o:'#ffc04a', n:'#4a3b4c', c:'#c42f58'},
  roux: {b:'#f28a35', l:'#ffd3a0', d:'#b9511a', o:'#8fd694', n:'#8a2f2a', c:'#2f7f7c'}
};
const COEUR = 'M0 9C-14-3-9-14-2-10L0-7 2-10C9-14 14-3 0 9Z';
let nid = 0;
const BONNET = '<g transform="rotate(-7 100 40)"><path d="M66 40C70 4 108-8 134 12 146 20 150 28 149 36 140 26 130 26 128 40Z" fill="#d6283f"/><path d="M118 6C140 8 150 22 149 36 140 26 130 26 128 40 128 26 124 14 118 6Z" fill="#a81a33"/><rect x="60" y="34" width="76" height="14" rx="7" fill="#fff4ea"/><circle cx="149" cy="38" r="9" fill="#fff4ea"/></g>';
function tete(k, h) {
  const c = ROBE[k], g = 'g' + ++nid;
  const oeil = (x, i) => {
    const arc = s => `<path d="M${x-13} ${82}q13 ${s} 26 0" fill="none" stroke="#2d1220" stroke-width="5" stroke-linecap="round"/>`;
    if (h === 'content' || (h === 'clin' && i)) return arc(-17);
    if (h === 'dodo') return arc(12);
    if (h === 'amour') return `<path d="${COEUR}" transform="translate(${x} 82) scale(1.35)" fill="#e0245e"/>`;
    const r = h === 'oh' ? 17 : 15;
    return `<g class="oeil"><ellipse cx="${x}" cy="80" rx="${r}" ry="${r+1}" fill="${c.o}"/><g class="pup"><ellipse cx="${x}" cy="80" rx="${h==='oh'?6:9}" ry="${h==='oh'?7:12}" fill="#2d1220"/><circle cx="${x+4}" cy="74" r="4" fill="#fff"/></g></g>`;
  };
  return `<defs><radialGradient id="${g}" cx=".5" cy=".25" r=".8"><stop offset="0" stop-color="${k==='roux'?'#ffab5c':'#a7b4c6'}"/><stop offset="1" stop-color="${c.b}"/></radialGradient></defs>
  <path d="M40 78 43 13Q44 4 52 9L94 38ZM160 78 157 13Q156 4 148 9L106 38Z" fill="${c.b}"/><path d="M52 52 54 25 77 40ZM148 52 146 25 123 40Z" fill="#f5a3a0"/>
  <path d="M100 30C146 30 171 55 169 88 167 122 135 134 100 134S33 122 31 88C29 55 54 30 100 30Z" fill="url(#${g})"/>
  ${k==='roux'?`<path d="M100 32v24M83 34l4 17M117 34l-4 17M33 82l17 4M34 99l16-1M167 82l-17 4M166 99l-16-1" stroke="${c.d}" stroke-width="7" stroke-linecap="round"/>`:`<path d="M31 92C38 128 70 134 100 134S162 128 169 92C158 117 132 124 100 124S42 117 31 92Z" fill="${c.d}" opacity=".35"/>`}
  <ellipse cx="86" cy="108" rx="19" ry="15" fill="${c.l}"/><ellipse cx="114" cy="108" rx="19" ry="15" fill="${c.l}"/>
  <ellipse cx="50" cy="105" rx="10" ry="6" fill="#ff6b6b" opacity=".45"/><ellipse cx="150" cy="105" rx="10" ry="6" fill="#ff6b6b" opacity=".45"/>
  ${oeil(71,0)}${oeil(129,1)}
  ${h==='oh'?'<ellipse cx="100" cy="118" rx="7" ry="8" fill="#6d1730"/>':`<path d="M86 108q7 10 14 1 7 9 14-1" fill="none" stroke="${c.n}" stroke-width="4" stroke-linecap="round"/>`}
  <path d="M92 95h16q3 0 1 3l-7 7q-2 2-4 0l-7-7q-2-3 1-3Z" fill="${c.n}"/>
  <path d="M64 106 24 101M64 112 27 118M136 106l40-5M136 112l37 6" stroke="#fff" stroke-width="2" opacity=".75" stroke-linecap="round"/>${new Date().getMonth() === 11 ? BONNET : ''}`;
}
const buste = (k, h = 'ouvert') => `<svg class="${k}" viewBox="18 0 164 140" overflow="visible" aria-hidden="true">${tete(k, h)}</svg>`;
function chat(k, h) {
  const c = ROBE[k];
  return `<g class="souffle"><path d="M62 108C30 160 20 235 38 256H162C180 235 170 160 138 108Z" fill="${c.b}"/>
  <path d="${k==='roux'?'M138 108C170 160 180 235 162 256H138C152 210 146 160 122 122Z':'M62 108C30 160 20 235 38 256H62C48 210 54 160 78 122Z'}" fill="${c.d}" opacity=".45"/>
  <path d="M76 126C62 165 66 205 100 218 134 205 138 165 124 126Z" fill="${c.l}"/>
  ${k==='roux'?`<path d="M36 178l22 5M32 200l24 3M164 178l-22 5M168 200l-24 3" stroke="${c.d}" stroke-width="8" stroke-linecap="round"/>`:''}
  <path d="M76 180V250M124 180V250" stroke="${c.b}" stroke-width="30" stroke-linecap="round"/><path d="M88 200v44M112 200v44" stroke="${c.d}" stroke-width="3" opacity=".5"/>
  <ellipse cx="74" cy="252" rx="21" ry="12" fill="${c.l}"/><ellipse cx="126" cy="252" rx="21" ry="12" fill="${c.l}"/>
  <path d="M62 128Q100 150 138 128" fill="none" stroke="${c.c}" stroke-width="11" stroke-linecap="round"/><circle cx="100" cy="146" r="9" fill="#ffd166"/><path d="M96 148h8" stroke="#8a5a10" stroke-width="2"/>
  ${tete(k, h)}</g>`;
}
function toits() {
  const fen = (x, y) => `<rect x="${x}" y="${y}" width="13" height="19" rx="2" fill="#ffd27a"/>`;
  const im = (x, y, w, f) => `<path d="M${x} 620V${y}l14-26h${w-28}l14 26V620Z" fill="${f}"/><path d="M${x+w*.6} ${y-24}v-30h22v30Z" fill="${f}"/>`;
  const loin = [0,95,180,290,372,470,560,655,742,840,925], pres = [-30,110,230,650,770,890];
  const et = [[70,60],[180,130],[260,40],[90,210],[760,70],[880,150],[950,50],[690,140],[330,110]];
  return `<svg viewBox="0 0 1000 620" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
  <defs><radialGradient id="lune"><stop offset=".6" stop-color="#fff3d6"/><stop offset="1" stop-color="#ffdca6"/></radialGradient><linearGradient id="toit" x2="0" y2="1"><stop stop-color="#6b1f40"/><stop offset="1" stop-color="#260a1c"/></linearGradient></defs>
  <g data-p="4">${et.map(([x,y],i)=>`<circle class="et" style="animation-delay:${i*.4}s" cx="${x}" cy="${y}" r="2.6" fill="#ffe6c9"/>`).join('')}
  <circle cx="500" cy="345" r="205" fill="#fff" opacity=".12"/><circle cx="500" cy="345" r="165" fill="url(#lune)"/><g fill="#f3c98f" opacity=".5"><circle cx="425" cy="290" r="20"/><circle cx="580" cy="265" r="13"/><circle cx="590" cy="400" r="24"/></g></g>
  <g data-p="8">${loin.map((x,i)=>im(x,400+(i*37)%60,108,'#d14a5e')).join('')}<path d="M845 400 868 215 874 180 880 215 903 400H889Q874 365 859 400Z" fill="#b93657"/></g>
  <g data-p="14">${pres.map((x,i)=>im(x,430+(i*43)%50,146,'#8f2750')+fen(x+26,470+(i*43)%50)+(i%2?fen(x+62,470+(i*43)%50):fen(x+92,500))).join('')}</g>
  <path d="M0 620V580Q500 525 1000 580V620Z" fill="url(#toit)"/><path d="M0 580Q500 525 1000 580" fill="none" stroke="#a8385a" stroke-width="9"/>
  <g fill="none" stroke-linecap="round"><g class="queue" style="transform-origin:380px 545px"><path d="M385 540C440 562 480 545 505 515C540 473 577 447 570 418C562 392 514 394 509 430" stroke="#f28a35" stroke-width="22"/><path d="M385 540C440 562 480 545 505 515C540 473 577 447 570 418C562 392 514 394 509 430" pathLength="100" stroke="#ffd3a0" stroke-width="22" stroke-dasharray="12 200" stroke-dashoffset="-88"/></g>
  <g class="queue qg" style="transform-origin:620px 545px"><path d="M507 529 493 513" stroke="#b9511a" stroke-width="29" stroke-linecap="butt"/><path d="M615 540C560 562 520 545 495 515C460 473 423 447 430 418C438 392 486 394 491 430" stroke="#8b99ad" stroke-width="22"/><path d="M615 540C560 562 520 545 495 515C460 473 423 447 430 418C438 392 486 394 491 430" pathLength="100" stroke="#c9d3e0" stroke-width="22" stroke-dasharray="12 200" stroke-dashoffset="-88"/></g></g>
  <g transform="translate(222 300)"><g class="chatb roux" data-a="caresse" data-v="roux">${chat('roux','ouvert')}</g></g>
  <g transform="translate(578 300)"><g class="chatb gris" data-a="caresse" data-v="gris">${chat('gris','ouvert')}</g></g></svg>`;
}
