import { carte, restaurant, allergenes } from './carte.js?v=20261228d';

const $ = (id) => document.getElementById(id);
// Un plat s'ouvre s'il a une vraie photo ou un modèle 3D ; sinon sa tuile affiche seulement le nom et le prix.
for (const r of carte) r.plats.forEach((p) => { p.r = r; p.encre ??= r.encre; p.nappe ??= r.nappes[0]; p.texte ??= p.groupe ? `${r.nom}, ${p.groupe === 'Menu' ? 'en menu' : 'seul'}` : ''; });
const plats = carte.flatMap((r) => r.plats).filter((p) => p.photo || p.modele);
const euros = (n) => n == null ? '' : n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 });
const fichier = (id, fin) => new URL(`plats/${id}${fin}`, document.baseURI).href;
const image = (p) => fichier(p.photo ? `photo-${p.id}` : p.modele, '.webp');
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Le menu ---------- */
$('nom').textContent = restaurant.nom;
const nav = document.querySelector('.rubriques');
for (const r of carte) {
  const a = document.createElement('a');
  a.href = `#${r.id}`; a.textContent = r.nom; nav.append(a);
  const s = document.createElement('section');
  s.className = 'rubrique'; s.id = r.id;
  const h = document.createElement('h2'); h.textContent = r.nom;
  s.append(h);
  r.nappes?.forEach((n, i) => s.style.setProperty(`--n${i + 1}`, n));
  const groupes = [...new Set(r.plats.map((p) => p.groupe))], grilles = {};
  if (groupes.length > 1) {
    const c = document.createElement('div'); c.className = 'choix volets'; c.role = 'group'; c.ariaLabel = r.nom;
    for (const n of groupes) { const b = document.createElement('button'); b.textContent = n; b.dataset.volet = n; b.onclick = () => r.volet(n); c.append(b); }
    s.append(c);
    r.volet = (n) => { for (const b of c.children) b.ariaPressed = b.dataset.volet === n; for (const k of groupes) grilles[k].hidden = k !== n; };
  }
  for (const n of groupes) { const g = grilles[n] = document.createElement('div'); g.className = r.vedette ? 'grille vedette' : 'grille'; s.append(g); }
  for (const p of r.plats) {
    const b = document.createElement('button'), ouvrable = plats.includes(p);
    b.className = 'plat liteaux'; b.dataset.plat = p.id; b.disabled = !ouvrable;
    if (r.vedette) b.style.setProperty('--nappe', p.nappe);
    b.style.setProperty('--encre-plat', p.encre);
    b.innerHTML = '<img alt="" width="750" height="600" loading="lazy"><span class="mots"><h3></h3><span class="bas"><span class="prix"></span><span class="en3d">3D</span></span></span>';
    ouvrable ? b.querySelector('img').src = image(p) : b.querySelector('img').remove();
    b.querySelector('h3').textContent = p.nom;
    b.querySelector('.prix').textContent = euros(p.prix);
    b.querySelector('.en3d').hidden = !p.modele;
    b.onclick = () => ouvrir(p, b);
    grilles[p.groupe].append(b);
  }
  r.volet?.(groupes[0]);
  $('carte').append(s);
}
nav.addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault();
  $(a.hash.slice(1)).scrollIntoView({ behavior: calme ? 'auto' : 'smooth' });
});
let vue;
const suivreRubrique = () => {
  const y = 140; let actif = carte[0].id;
  for (const r of carte) if ($(r.id).getBoundingClientRect().top < y) actif = r.id;
  if (innerHeight + scrollY > document.documentElement.scrollHeight - 4 && scrollY > 0) actif = carte.at(-1).id;
  for (const a of nav.children) a.hash === `#${actif}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  if (vue === actif) return;
  vue = actif; const a = nav.querySelector('[aria-current]');
  nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: calme ? 'auto' : 'smooth' });
};
addEventListener('scroll', suivreRubrique, { passive: true }); suivreRubrique();

/* ---------- La 3D ---------- */
// Chargée à la première ouverture d'un plat : le menu reste instantané.
let studio;
const lancerStudio = () => (studio ??= import('./studio.js?v=20261228d').then((m) => m.creerStudio({ calme })).catch((e) => { studio = null; throw e; }));

let lienPhoto = null, plat = null, declencheur = null, demande = 0;

async function montrer(scene, mode) {
  const n = ++demande, p = plat;
  scene.classList.remove('prete', 'touchee');
  const jauge = scene.querySelector('.charge i');
  if (jauge) jauge.style.width = '4%';
  try {
    const s = await lancerStudio();
    if (n !== demande) return;
    await s.poser(scene, mode, p, fichier(p.modele, '.json'), (f) => { if (jauge && n === demande) jauge.style.width = `${4 + f * 96}%`; });
    if (n === demande) scene.classList.add('prete');
  } catch (e) {
    console.error(e);
    if (n !== demande) return;
    scene.querySelector('.charge')?.setAttribute('hidden', '');
    if (mode === 'table') $('aide').textContent = 'Le plat n’a pas pu se charger. Vérifiez votre connexion, puis revenez au menu et réessayez.';
  }
}

function remplir() {
  const f = $('fiche');
  $('table').style.setProperty('--nappe', plat.nappe);
  f.style.setProperty('--nappe', plat.nappe); f.style.setProperty('--encre-plat', plat.encre);
  $('f-image').src = image(plat); $('f-image').alt = plat.nom;
  $('f-nom').textContent = $('t-nom').textContent = plat.nom;
  $('f-prix').textContent = euros(plat.prix); $('f-texte').textContent = plat.texte;
  $('f-taille').textContent = plat.taille ?? ''; $('f-taille').hidden = $('d-taille').hidden = !plat.taille;
  $('actions').hidden = !plat.modele; $('bientot').hidden = !!plat.modele; $('choix').hidden = !plat.photo || !plat.modele;
  $('f-texte').hidden = !plat.texte; if (plat.groupe) plat.r.volet?.(plat.groupe);
  $('f-allergenes').textContent = allergenes;
}
// La vraie photo d'abord quand elle existe ; sinon le plat en 3D.
function afficher(mode = plat.photo ? 'photo' : '3d') {
  for (const b of $('choix').children) b.setAttribute('aria-pressed', b.dataset.mode === mode);
  $('scene-fiche').classList.toggle('photo', mode === 'photo');
  if (mode === '3d') return montrer($('scene-fiche'), 'fiche');
  demande++; $('scene-fiche').classList.remove('prete', 'touchee'); studio?.then((s) => s.pause());
}
$('choix').onclick = (e) => { const m = e.target.closest('[data-mode]')?.dataset.mode; if (m) afficher(m); };
const adresse = (h) => { try { history.replaceState(null, '', h || '#menu'); } catch { /* adresse figée : sans effet sur le menu */ } };

function ouvrir(p, bouton) {
  plat = p; declencheur = bouton ?? document.querySelector(`[data-plat="${p.id}"]`); remplir();
  const f = $('fiche'), r = declencheur.getBoundingClientRect();
  f.hidden = false; document.body.classList.add('bloque'); $('menu').inert = true;
  f.style.setProperty('--h', `${Math.max(0, r.top)}px`); f.style.setProperty('--b', `${Math.max(0, innerHeight - r.bottom)}px`);
  f.classList.add('ouvre'); f.focus({ preventScroll: true });
  adresse(`#plat-${p.id}`); afficher();
}
function fermer() {
  demande++; $('fiche').hidden = true; $('fiche').classList.remove('ouvre'); $('menu').inert = false;
  document.body.classList.remove('bloque'); adresse();
  studio?.then((s) => s.pause()); declencheur?.focus({ preventScroll: false });
}
function changer(pas) {
  const liste = $('table').hidden ? plats : plats.filter((p) => p.modele);
  plat = liste[(liste.indexOf(plat) + pas + liste.length) % liste.length];
  declencheur = document.querySelector(`[data-plat="${plat.id}"]`);
  remplir(); adresse(`#plat-${plat.id}`);
  $('table').hidden ? afficher() : montrer($('scene-table'), 'table');
}
$('retour').onclick = fermer;
document.querySelectorAll('[data-pas]').forEach((b) => (b.onclick = () => changer(+b.dataset.pas)));
addEventListener('keydown', (e) => {
  if (!plat || $('avis').open || e.target.matches?.('input,textarea')) return;
  if (e.key === 'Escape') $('table').hidden ? ($('fiche').hidden || fermer()) : quitterTable();
  if ($('fiche').hidden) return;
  if (e.key === 'ArrowLeft') changer(-1);
  if (e.key === 'ArrowRight') changer(1);
});

/* ---------- Voir sur la table ---------- */
// iPhone : AR Quick Look (.usdz). Android : Scene Viewer (.glb). Ailleurs, ou page intégrée dans un cadre : photo de la table.
const encadre = window.self !== window.top;
const ios = document.createElement('a').relList?.supports?.('ar');
const android = /android/i.test(navigator.userAgent);
const ra = !encadre && location.protocol === 'https:' && (ios ? 'ios' : android ? 'android' : null);
$('voir-photo').hidden = !ra;
$('voir').onclick = () => {
  if (ra === 'ios') {
    const a = document.createElement('a');
    a.rel = 'ar'; a.href = `${fichier(plat.modele, '.usdz')}#allowsContentScaling=0`;
    a.append(document.createElement('img')); a.click();
  } else if (ra === 'android') {
    const q = new URLSearchParams({ file: fichier(plat.modele, '.glb'), mode: 'ar_preferred', title: plat.nom, resizable: 'false' });
    location.href = `intent://arvr.google.com/scene-viewer/1.2?${q}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(location.href)};end;`;
  } else ouvrirTable();
};
$('voir-photo').onclick = ouvrirTable;
function ouvrirTable() {
  if (!lienPhoto) $('aide').textContent = encadre ? 'La caméra en direct est bloquée dans cet aperçu. Prenez votre table en photo pour y poser le plat.' : 'Prenez votre table en photo pour y poser le plat.';
  $('table').hidden = false; $('fiche').inert = true; $('table').focus({ preventScroll: true });
  montrer($('scene-table'), 'table');
}
function quitterTable() {
  $('table').hidden = true; $('fiche').inert = false; afficher('3d'); $('voir').focus();
}
$('retour-fiche').onclick = quitterTable;
$('fichier').onchange = (e) => {
  const f = e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f), img = new Image();
  img.onload = () => {
    if (lienPhoto) URL.revokeObjectURL(lienPhoto);
    lienPhoto = url; $('photo').src = url; $('photo').alt = 'Votre table'; $('photo').hidden = false;
    $('t-photo').textContent = 'Changer de photo';
    $('aide').textContent = 'Glissez le plat à sa place. Deux doigts pour l’agrandir ou le tourner.';
  };
  img.onerror = () => { URL.revokeObjectURL(url); $('aide').textContent = 'Cette image ne s’ouvre pas ici. Choisissez une photo JPEG ou PNG.'; };
  img.src = url; e.target.value = '';
};
$('r-taille').oninput = (e) => studio?.then((s) => s.regler({ taille: +e.target.value }));
$('r-angle').oninput = (e) => studio?.then((s) => s.regler({ angle: +e.target.value }));
$('tourner').onclick = () => studio?.then((s) => s.regler({ tour: Math.PI / 6 }));
document.addEventListener('taille', (e) => ($('r-taille').value = e.detail));

/* ---------- Avis ---------- */
const CLE = 'menu3d-avis';
const notes = ['Pas encore', 'Un peu', 'Beaucoup', 'J’adore'];
$('a-note').innerHTML = notes.map((n, i) => `<label><input type="radio" name="note" id="note-${i}" value="${n}">${n}</label>`).join('');
const lire = () => ({ note: document.querySelector('[name=note]:checked')?.value ?? '', plus: $('a-plus').value.trim(), moins: $('a-moins').value.trim() });
try {
  const b = JSON.parse(localStorage.getItem(CLE) || '{}');
  $('a-plus').value = b.plus ?? ''; $('a-moins').value = b.moins ?? '';
  const i = notes.indexOf(b.note); if (i >= 0) $(`note-${i}`).checked = true;
} catch { /* pas de brouillon */ }
$('avis').addEventListener('input', () => { try { localStorage.setItem(CLE, JSON.stringify(lire())); } catch { /* stockage indisponible */ } });
document.querySelector('[data-avis]').onclick = () => $('avis').showModal();
$('avis').onclick = (e) => { if (e.target === $('avis')) $('avis').close(); };
const partage = !encadre && !!navigator.share;
if (partage) { $('a-envoyer').textContent = 'Envoyer mon avis'; $('etat-avis').textContent = 'Choisissez ensuite à qui l’envoyer.'; }
$('a-envoyer').onclick = async () => {
  const a = lire(), etat = $('etat-avis');
  if (!a.note && !a.plus && !a.moins) { etat.textContent = 'Répondez à une question au moins.'; return; }
  const t = ['Mon avis sur le menu 3D', a.note && `Le menu me plaît : ${a.note}`, a.plus && `À garder : ${a.plus}`, a.moins && `À changer : ${a.moins}`].filter(Boolean).join('\n');
  try {
    if (partage) { await navigator.share({ text: t }); etat.textContent = 'Merci !'; }
    else { await navigator.clipboard.writeText(t); etat.textContent = 'Avis copié. Collez-le dans un message, WhatsApp ou SMS.'; }
  } catch (e) {
    if (e.name === 'AbortError') return;
    $('a-moins').value = t; $('a-moins').focus(); $('a-moins').select();
    etat.textContent = 'La copie automatique est bloquée ici. Copiez le texte sélectionné ci-dessus.';
  }
};

/* ---------- Lien direct vers un plat ---------- */
const direct = () => { const p = plats.find((x) => location.hash === `#plat-${x.id}`); if (p && p !== plat) ouvrir(p); };
addEventListener('hashchange', direct); direct();
