/* Pyramide Énergie — comportements communs à toutes les pages */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FILE = (location.pathname.split('/').pop() || '/').toLowerCase();
const ARR = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* ---------------- En-tête : méga-menus et tiroir mobile ---------------- */
const items = $$('.hnav .it');
let tm;
const closeAll = except => items.forEach(i => { if (i !== except) { i.classList.remove('open'); const b = $('.lk', i); b && b.setAttribute('aria-expanded', 'false'); } });
items.forEach(it => {
  const b = $('.lk', it); if (!$('.mega', it)) return;
  const open = () => { clearTimeout(tm); closeAll(it); it.classList.add('open'); b.setAttribute('aria-expanded', 'true'); };
  const close = () => { tm = setTimeout(() => { it.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }, 160); };
  if (matchMedia('(hover:hover)').matches) { it.addEventListener('mouseenter', open); it.addEventListener('mouseleave', close); }
  b.addEventListener('click', e => { e.preventDefault(); it.classList.contains('open') ? (it.classList.remove('open'), b.setAttribute('aria-expanded', 'false')) : open(); });
});
document.addEventListener('click', e => { if (!e.target.closest('.hnav')) closeAll(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); dr(false); } });
const drawer = $('#drawer');
const dr = on => { if (!drawer) return; drawer.classList.toggle('open', on); drawer.setAttribute('aria-hidden', String(!on)); drawer.inert = !on; document.documentElement.style.overflow = on ? 'hidden' : ''; if (on) $('.xbtn', drawer).focus(); };
/* liens téléphone : ouverts hors du cadre de la page (sinon certains navigateurs bloquent l'appel) */
$$('a[href^="tel:"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-drawer]').forEach(b => b.addEventListener('click', () => dr(b.dataset.drawer === 'open')));
drawer && $('.scrim', drawer).addEventListener('click', () => dr(false));
drawer && $$('a', drawer).forEach(a => a.addEventListener('click', () => dr(false)));

/* ---------------- Contexte de la page ---------------- */
const PAGE_PROD = {'/pompe-a-chaleur-air-eau':'pac-air-eau','/pompe-a-chaleur-air-air':'pac-air-air','/chauffe-eau-thermodynamique':'ballon','/isolation-murs-exterieur':'ite','/isolation-murs-interieur':'iti','/isolation-combles':'combles','/isolation-planchers':'plancher','/ventilation':'vmc','/fenetres':'fenetres'};
const PAGE_TRAV = {'/chauffage':'chauffage','/isolation-murs':'murs'};
const ctx = PAGE_PROD[FILE] || PAGE_TRAV[FILE] || '';
const FOR = {'pac-air-eau':'ma pompe à chaleur air/eau','pac-air-air':'ma pompe à chaleur air/air','ballon':'mon chauffe-eau thermodynamique','ite':'mon isolation par l\'extérieur','iti':'mon isolation par l\'intérieur','combles':'l\'isolation de mes combles','plancher':'l\'isolation de mon plancher','vmc':'ma ventilation','fenetres':'mes fenêtres'};
const SOL = {'/chauffage':'nos solutions de chauffage','/pompe-a-chaleur-air-eau':'la pompe à chaleur air/eau','/pompe-a-chaleur-air-air':'la pompe à chaleur air/air','/chauffe-eau-thermodynamique':'le chauffe-eau thermodynamique','/isolation-murs':'l\'isolation des murs','/isolation-murs-exterieur':'l\'isolation par l\'extérieur','/isolation-murs-interieur':'l\'isolation par l\'intérieur','/isolation-combles':'l\'isolation des combles','/isolation-planchers':'l\'isolation des planchers','/ventilation':'la ventilation','/fenetres':'nos fenêtres','/financements':'tous les financements','/financement-maprimerenov':'MaPrimeRénov\'','/financement-prime-energie':'la Prime énergie','/financement-eco-ptz':'l\'éco-prêt à taux zéro','/financement-autres-aides':'la TVA réduite et les autres aides'};
const isContact = a => { const h = a.getAttribute('href') || '', t = a.textContent.toLowerCase(); return /(^|\/)(index\.html)?#fin$/.test(h) || h === '#' && /contact|conseill|rappel/.test(t) || /^projet\.html/.test(h) || /être contacté|être rappelé|devis gratuit|démarrer mon projet|parler à un conseiller|parlons de votre projet|parler de mes travaux/.test(t); };
const projetHref = trav => '/projet' + (trav ? '?travaux=' + encodeURIComponent(trav) : '');

/* ---------------- Boutons : un libellé par destination ---------------- */
function kind(a){
  const h = (a.getAttribute('href') || '').split('#')[0];
  if (/^simulateur\.html/.test(h)) return 1;
  if (isContact(a)) return 2;
  if (SOL[h.split('?')[0]]) return 0;
  return -1;
}
function norm(root){
  $$('a.btn, a.tlink', root).forEach(a => {
    if (a.closest('header.top, #drawer, .no-norm') || a.dataset.n) return;
    a.dataset.n = '1';
    if (a.dataset.keep) return;
    const k = kind(a), h = a.getAttribute('href') || '';
    if (k === 1) {
      const p = new URLSearchParams(h.split('?')[1] || '').get('produit');
      if (a.classList.contains('btn')) a.innerHTML = (p && FOR[p] ? 'Estimer les aides pour ' + FOR[p] : 'Estimer mes aides');
    } else if (k === 2) {
      const m = h.match(/travaux=([^&#]+)/);
      a.setAttribute('href', projetHref(m ? decodeURIComponent(m[1]) : ctx));
      if (a.classList.contains('btn')) { a.textContent = 'Parlons de votre projet'; if (!a.classList.contains('b-wline') && !a.classList.contains('b-green')) { a.classList.remove('b-line'); a.classList.add('b-blue'); } }
      else a.textContent = 'Ou parlons de votre projet';
    } else if (k === 0 && a.classList.contains('btn')) {
      const f = h.split('#')[0].split('?')[0];
      if (f !== FILE && !/schéma|étapes/i.test(a.textContent)) { a.innerHTML = 'Découvrir ' + SOL[f] + ARR; if (!a.classList.contains('b-wline')) { a.classList.remove('b-green', 'b-blue'); a.classList.add('b-line'); } }
    }
  });
  // ordre Découvrir → Estimer → Conseiller, sans doublon, deux boutons au plus
  const groups = new Set($$('a.btn', root).filter(a => !a.closest('header.top, #drawer, .no-norm')).map(a => a.parentElement));
  groups.forEach(g => {
    const bs = [...g.children].filter(x => x.matches('a.btn'));
    if (bs.length < 2) return;
    const seen = new Set();
    bs.forEach(b => { const key = (b.getAttribute('href') || '').split('#')[0]; if (seen.has(key)) b.remove(); else seen.add(key); });
    const left = [...g.children].filter(x => x.matches('a.btn'));
    const sorted = [...left].sort((a, b) => kind(a) - kind(b));
    if (sorted.some((b, i) => b !== left[i])) sorted.forEach(b => g.appendChild(b));
    const btns = [...g.children].filter(x => x.matches('a.btn'));
    if (btns.length > 2) { const c = btns.find(b => kind(b) === 2); if (c) { c.className = 'tlink'; c.textContent = 'Ou parlons de votre projet'; g.after(c); } }
  });
}

/* ---------------- Sous-menus horizontaux : l'onglet de la page en cours toujours visible ---------------- */
$$('nav.sub').forEach(nav => {
  const cur = $('[aria-current="page"], a.on', nav); if (!cur) return;
  let box = cur.parentElement; while (box && box !== nav.parentElement && box.scrollWidth <= box.clientWidth) box = box.parentElement;
  if (!box || box.scrollWidth <= box.clientWidth) return;
  const c = () => { box.scrollLeft = cur.offsetLeft - box.offsetLeft - (box.clientWidth - cur.offsetWidth) / 2; };
  c(); addEventListener('load', c);
});
/* ---------------- Carrousels de cartes (« Ils se cumulent ») ---------------- */
$$('.crow').forEach(row => {
  const sec = row.closest('section'), step = () => { const c = row.querySelector('.cs'); return c ? c.offsetWidth + 16 : row.clientWidth * .8; };
  const upd = () => { const p = $('.cprev', sec), n = $('.cnext', sec); if (p) p.disabled = row.scrollLeft < 4; if (n) n.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; };
  $('.cprev', sec)?.addEventListener('click', () => row.scrollBy({left: -step()}));
  $('.cnext', sec)?.addEventListener('click', () => row.scrollBy({left: step()}));
  row.addEventListener('scroll', upd, {passive: true}); addEventListener('resize', upd); upd();
});
/* ---------------- Mobile : textes de justification à la demande ---------------- */
const JUST = [['.aides .note, .sim .note, .dnote, .cnote2, .tot-note', 'Comment sont calculées ces aides ?'], ['.pnote:not(.no-print)', 'Précisions techniques']];
function mjust(root){
  if (!matchMedia('(max-width:760px)').matches) return;
  JUST.forEach(([sel, label]) => $$(sel, root).forEach(n => {
    if (n.dataset.mj || n.closest('details')) return; n.dataset.mj = '1';
    const d = document.createElement('details'); d.className = 'mj'; d.innerHTML = '<summary>' + label + '</summary>';
    n.before(d); d.appendChild(n);
  }));
}
/* ---------------- Cartes cliquables ---------------- */
const GOAR = '<span class="goar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
function cards(root){
  $$('a.card, a.fcard, a.ccard, a.idg, a.idc, a.ac, a.pcard, .card:has(a.cover), article:has(a.cover), .clk', root).forEach(c => {
    if (c.classList.contains('is-click')) return;
    c.classList.add('is-click');
    if (!c.querySelector('.goar')) c.insertAdjacentHTML('beforeend', GOAR);
  });
}

/* ---------------- Mots-clés reliés à leur page ---------------- */
const KW = [
  [/\bMaPrimeRénov'(?! Copropriété| rénovation d'ampleur)/, '/financement-maprimerenov'],
  [/\bPrime énergie\b/, '/financement-prime-energie'],
  [/\b[ée]co-prêt à taux zéro\b/i, '/financement-eco-ptz'],
  [/\bTVA (?:réduite|à 5,5 %)/, '/financement-autres-aides'],
  [/\bmandataire\b/, '/financement-maprimerenov#mandataire'],
  [/\bpompe à chaleur air\/eau\b/i, '/pompe-a-chaleur-air-eau'],
  [/\bpompe à chaleur air\/air\b/i, '/pompe-a-chaleur-air-air'],
  [/\bchauffe-eau thermodynamique\b/i, '/chauffe-eau-thermodynamique'],
  [/\bisolation (?:des murs )?par l'extérieur\b/i, '/isolation-murs-exterieur'],
  [/\bisolation (?:des murs )?par l'intérieur\b/i, '/isolation-murs-interieur'],
  [/\bisolation des combles\b/i, '/isolation-combles'],
  [/\b(?:isolation du |)plancher bas\b/i, '/isolation-planchers'],
  [/\bVMC double flux\b/, '/ventilation'],
  [/\bsimulateur\b/, '/simulateur'],
];
function keywords(){
  const zone = $$('main p, main li, main .a, main dd').filter(n => !n.closest('a, button, h1, h2, h3, h4, nav, .no-kw, .calc, .brief, .endband, .res, .pose, summary, .mega, footer, header, label, .chips, .schips, .incl, .ticket, .fan, .pickr, .idgrid, .dsteps, .outc, .tool2, .card, .sim, .live, .recap, .facts, .dh, .flow, .gold'));
  const used = new Set();
  KW.forEach(([re, href]) => {
    const f = href.split('#')[0];
    if (f === FILE || used.has(f + re)) return;
    for (const el of zone) {
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement.closest('a, b, strong, button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
      let n, done = false;
      while ((n = tw.nextNode())) {
        const m = n.data.match(re); if (!m) continue;
        const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const a = document.createElement('a'); a.className = 'kw'; a.href = href; r.surroundContents(a); done = true; break;
      }
      if (done) { used.add(f + re); break; }
    }
  });
}

/* ---------------- Apparitions et compteurs ---------------- */
function reveal(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
  $$('.rv').forEach(x => io.observe(x));
  const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), d = 1400;
    const step = t => { const p = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('fr-FR').replace(/ | /g, ' ') + (el.dataset.suf || ''); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); }), {threshold: .6});
  $$('[data-count]').forEach(x => co.observe(x));
}

/* ---------------- Mémoriser une simulation pour la fiche projet ---------------- */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="/projet"]'); if (a && window.__peSim) try { sessionStorage.setItem('pe_sim', JSON.stringify(window.__peSim())); } catch (_) {} });

/* ---------------- Fiches matériel : détail en fenêtre ---------------- */
let dlg;
function modal(c){
  if (!dlg) {
    dlg = document.createElement('dialog'); dlg.className = 'pmodal';
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.pmx')) dlg.close(); });
    dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
    document.body.appendChild(dlg);
  }
  const q = sel => c.querySelector(sel), cl = sel => { const n = q(sel); if (!n) return null; const k = n.cloneNode(true); k.hidden = false; return k; };
  dlg.innerHTML = '<button type="button" class="pmx" aria-label="Fermer">×</button><div class="pmb"></div>';
  const body = dlg.querySelector('.pmb');
  const spec = cl('.sp') || cl('dl'); if (spec) spec.classList.add('sp');
  [cl('.ph') || cl('.sw'), cl('.pref'), cl('h4'), cl('.hk'), cl('.ds'), spec].forEach(n => n && body.appendChild(n));
  const ref = q('.pf span'); if (ref) { const r = document.createElement('p'); r.className = 'pmref'; r.textContent = ref.textContent; body.appendChild(r); }
  document.documentElement.style.overflow = 'hidden';
  dlg.showModal();
}
function pcards(root){
  $$('.pcard, .mcard', root).forEach(c => {
    if (c.dataset.fold) return; const ds = $('.ds', c), sp = $('.sp', c) || $('dl', c); if (!ds && !sp) return;
    c.dataset.fold = '1';
    ds && (ds.hidden = true); sp && (sp.hidden = true);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pmore'; b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = '<span>Descriptif et caractéristiques</span><i aria-hidden="true">+</i>';
    (ds || sp).before(b); c.classList.add('folded');
    b.addEventListener('click', () => modal(c));
  });
}

/* ---------------- FAQ : réponses en fenêtre ---------------- */
let fdl;
function faqOpen(list, i){
  if (!fdl) {
    fdl = document.createElement('dialog'); fdl.className = 'pmodal faqm';
    fdl.addEventListener('click', e => { if (e.target === fdl || e.target.closest('.pmx')) fdl.close(); });
    fdl.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
    document.body.appendChild(fdl);
  }
  const d = list[i], q = d.querySelector('summary').textContent.trim(), a = d.querySelector('.a');
  fdl.innerHTML = `<button type="button" class="pmx" aria-label="Fermer">×</button><div class="pmb"><span class="fk">Question fréquente · ${i + 1} sur ${list.length}</span><h4></h4><div class="fa"></div>
    <div class="fnav"><button type="button" class="fpv" ${i ? '' : 'disabled'}>← Précédente</button><button type="button" class="fnx" ${i < list.length - 1 ? '' : 'disabled'}>Suivante →</button></div>
    <p class="fmore">Une autre question ? <a href="/projet">Parlons de votre projet</a></p></div>`;
  fdl.querySelector('h4').textContent = q;
  const fa = fdl.querySelector('.fa'); [...a.childNodes].forEach(n => fa.appendChild(n.cloneNode(true)));
  fdl.querySelector('.fpv').addEventListener('click', () => faqOpen(list, i - 1));
  fdl.querySelector('.fnx').addEventListener('click', () => faqOpen(list, i + 1));
  document.documentElement.style.overflow = 'hidden';
  if (!fdl.open) fdl.showModal();
}
function faqs(root){
  $$('.faq', root).forEach(sec => {
    if (sec.dataset.fq) return; sec.dataset.fq = '1';
    const list = $$('details', sec).filter(d => d.querySelector('summary') && d.querySelector('.a'));
    list.forEach((d, i) => { const s = d.querySelector('summary'); s.setAttribute('aria-haspopup', 'dialog');
      s.addEventListener('click', e => { e.preventDefault(); faqOpen(list, i); }); });
  });
}
/* ---------------- Cartes « Pompe à chaleur air/eau » : signal des aides renforcées ---------------- */
function oppCards(root){
  $$('article.card', root).forEach(c => {
    if (c.dataset.opp) return;
    const l = $('a.cover', c) || $('a', c); if (!l || !/\/pompe-a-chaleur-air-eau$/.test(l.getAttribute('href') || '')) return;
    c.dataset.opp = '1';
    const ph = $('.ph', c); if (ph && !$('.ribn', ph)) ph.insertAdjacentHTML('beforeend', '<span class="ribn">Jusqu\'à 100 % financée</span>');
    const aid = $('.aid', c); if (aid) aid.insertAdjacentHTML('beforebegin', '<p class="aidp"><span><b>Aides renforcées depuis le 11 décembre 2026</b> pour remplacer une chaudière gaz ou fioul, selon vos revenus.</span></p>');
  });
}
function run(){ oppCards(document); faqs(document); pcards(document); norm(document); cards(document); mjust(document); keywords(); reveal(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
// Contenus rendus plus tard (simulateur, schémas)
const main = $('main');
if (main) new MutationObserver(ms => { if (ms.some(m => m.addedNodes.length)) { oppCards(main); pcards(main); norm(main); cards(main); mjust(main); } }).observe(main, {childList: true, subtree: true});

/* ---------------- Opportunité pompe à chaleur air/eau ----------------
   Petit encart en bas de l'écran, jamais bloquant. Il s'affiche au moment où il prolonge la visite :
   - le visiteur a lu une bonne partie d'une page liée au chauffage ou aux aides ;
   - ou il consulte une 2e page du site (il s'intéresse) ;
   - ou, sur ordinateur, sa souris quitte la page par le haut (il s'apprête à partir).
   Une fois par visite ; refermé = pas avant 14 jours. Jamais sur la page PAC air/eau, le simulateur, le formulaire. */
(() => {
  const P = location.pathname.replace(/\/$/, '') || '/';
  const NO = ['/pompe-a-chaleur-air-eau', '/simulateur', '/projet', '/informations-legales', '/renovation-interieure', '/flash-arrete-8-decembre-2026-pac'];
  if (NO.includes(P) || document.querySelector('.err404')) return;
  const MSG = {
    def: ['Le bon moment pour la pompe à chaleur', 'Depuis le 11 décembre 2026, la prime pour remplacer une chaudière gaz ou fioul est renforcée : votre pompe à chaleur air/eau peut être financée jusqu\'à 100 %, selon vos revenus.'],
    aa: ['Vous chauffez avec une chaudière ?', 'Pour remplacer une chaudière gaz ou fioul, la pompe à chaleur air/eau bénéficie d\'une prime renforcée depuis le 11 décembre 2026 : jusqu\'à 100 % financée, selon vos revenus.'],
    mpr: ['La pompe à chaleur reste très aidée', 'MaPrimeRénov\' ne la finance plus seule, mais la prime énergie a été renforcée : votre pompe à chaleur air/eau peut être financée jusqu\'à 100 %, selon vos revenus.'],
    cet: ['Et si vous changiez aussi de chauffage ?', 'Une pompe à chaleur air/eau chauffe la maison et produit l\'eau chaude. Depuis le 11 décembre 2026, elle peut être financée jusqu\'à 100 %, selon vos revenus.'],
    iso: ['Vous isolez ? Pensez aussi au chauffage', 'Avec une maison mieux isolée, une pompe à chaleur air/eau est encore plus efficace. Depuis le 11 décembre 2026, elle peut être financée jusqu\'à 100 %, selon vos revenus.'],
  };
  const K = {'/financement-maprimerenov': 'mpr', '/pompe-a-chaleur-air-air': 'aa', '/chauffe-eau-thermodynamique': 'cet'};
  const k = K[P] || (/^\/(isolation|ventilation|fenetres)/.test(P) ? 'iso' : 'def');
  /* pages où la lecture déclenche l'encart (sur les autres : 2e page vue ou départ) */
  const READ = /^\/(|chauffage|financement.*|flash-.*|qui-sommes-nous|pompe-a-chaleur-air-air|chauffe-eau-thermodynamique)$/.test(P);
  let st = {}; try { st = {s: sessionStorage.getItem('pe_opp'), l: +localStorage.getItem('pe_opp_x') || 0, n: (+sessionStorage.getItem('pe_pv') || 0) + 1}; sessionStorage.setItem('pe_pv', String(st.n)); } catch (_) {}
  if (st.s || Date.now() - (st.l || 0) < 14 * 864e5) return;
  const [t, m] = MSG[k];
  let done = false;
  const show = () => {
    if (done || document.querySelector('.opp') || document.documentElement.style.overflow === 'hidden' || document.querySelector('dialog[open]')) return;
    done = true; off();
    try { sessionStorage.setItem('pe_opp', '1'); } catch (_) {}
    const el = document.createElement('aside'); el.className = 'opp'; el.setAttribute('aria-label', 'Information sur les aides');
    el.innerHTML = `<img class="oth" src="/sol-pac-ext-800.webp" alt="" width="64" height="64">
      <div><b>${t}</b><p class="ol">${m}</p><p class="os">Pompe à chaleur air/eau : jusqu'à 100 % financée selon vos revenus, depuis le 11 décembre 2026.</p><a href="/simulateur?produit=pac-air-eau">Vérifier mon éligibilité <span aria-hidden="true">→</span></a><small>Sous conditions · estimation en 2 minutes</small></div>
      <button type="button" class="ox" aria-label="Fermer">×</button>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    el.querySelector('.ox').addEventListener('click', () => { el.classList.remove('on'); setTimeout(() => el.remove(), 500); try { localStorage.setItem('pe_opp_x', String(Date.now())); } catch (_) {} });
  };
  const t0 = Date.now(), seuil = P === '/' ? .45 : .35;
  const onS = () => { const h = document.documentElement.scrollHeight - innerHeight; if (READ && h > 0 && scrollY / h >= seuil) show(); };
  const onOut = e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - t0 > 8000) show(); };
  const tms = [];
  const off = () => { removeEventListener('scroll', onS); document.removeEventListener('mouseout', onOut); tms.forEach(clearTimeout); };
  addEventListener('scroll', onS, {passive: true});
  if (matchMedia('(hover:hover)').matches) document.addEventListener('mouseout', onOut);
  if (st.n >= 2) tms.push(setTimeout(show, 7000));      // 2e page de la visite : il s'intéresse
  if (READ) tms.push(setTimeout(show, 40000));          // ou après 40 s de lecture
})();
})();
