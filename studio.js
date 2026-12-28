import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const RAD = Math.PI / 180, borne = THREE.MathUtils.clamp;

// Un plat = un fichier .json (la forme) et ses images .webp. On recompose le modèle GLB en mémoire.
async function lire(url, avance) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${r.status} ${url}`);
  const flux = r.body.getReader(), morceaux = []; let n = 0;
  for (let m; !(m = await flux.read()).done;) { morceaux.push(m.value); avance(n += m.value.length); }
  const { gltf, bin } = JSON.parse(await new Blob(morceaux).text());
  const brut = atob(bin), entete = new TextEncoder().encode(JSON.stringify(gltf));
  const a = Math.ceil(entete.length / 4) * 4, b = Math.ceil(brut.length / 4) * 4, total = 28 + a + b;
  const glb = new ArrayBuffer(total), v = new DataView(glb), o = new Uint8Array(glb);
  [0x46546c67, 2, total, a, 0x4e4f534a].forEach((x, i) => v.setUint32(i * 4, x, true));
  o.fill(32, 20, 20 + a); o.set(entete, 20);
  v.setUint32(20 + a, b, true); v.setUint32(24 + a, 0x004e4942, true);
  for (let i = 0, d = 28 + a; i < brut.length; i++) o[d + i] = brut.charCodeAt(i);
  return glb;
}

export function creerStudio({ calme }) {
  const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
  rendu.toneMapping = THREE.NeutralToneMapping;
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.VSMShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .02, 10);
  const pm = new THREE.PMREMGenerator(rendu);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .95; pm.dispose();
  const soleil = new THREE.DirectionalLight(0xfff1de, 2.5);
  soleil.position.set(-.26, .8, -.2); soleil.castShadow = true;
  soleil.shadow.mapSize.set(1024, 1024); soleil.shadow.radius = 11; soleil.shadow.blurSamples = 20; soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .0012;
  Object.assign(soleil.shadow.camera, { left: -.26, right: .26, top: .26, bottom: -.26, near: .2, far: 1.8 });
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.ShadowMaterial({ opacity: .4 }));
  sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true;
  const porte = new THREE.Group(); // le plat, que l'on fait tourner et glisser
  scene.add(soleil, soleil.target, sol, porte);

  /* Chargement : deux plats au plus en mémoire, pour ménager les téléphones. */
  const chargeur = new GLTFLoader(), cache = new Map(), suivis = new Map();
  const liberer = (o) => o.traverse((m) => { if (!m.isMesh) return; m.geometry.dispose(); for (const t of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap']) m.material[t]?.dispose(); m.material.dispose(); });
  function charger(url, avance) {
    suivis.set(url, avance);
    if (!cache.has(url)) {
      const c = lire(url, (n) => suivis.get(url)?.(1 - Math.exp(-n / 1.2e6))).then((glb) => chargeur.parseAsync(glb, url.replace(/[^/]*$/, ''))).then((g) => {
        g.scene.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; for (const t of ['map', 'normalMap']) if (m.material[t]) m.material[t].anisotropy = 4; } });
        return g.scene;
      });
      c.catch(() => cache.delete(url)); cache.set(url, c);
    } else { const c = cache.get(url); cache.delete(url); cache.set(url, c); }
    while (cache.size > 2) { const [k, v] = cache.entries().next().value; cache.delete(k); v.then((o) => { if (o.parent) o.removeFromParent(); liberer(o); }, () => {}); }
    return cache.get(url);
  }

  let boite = null, mode = 'fiche', vue = { d: .5, y: .03, a: 40 }, actif = false, sale = true, libre = false;
  const etat = { az: 0, el: 40, zoom: 1, vAz: 0 };
  const table = { taille: 1, angle: 36, x: 0, z: 0, tour: 0 };

  function cadrer() {
    if (mode === 'fiche') {
      camera.fov = 30;
      const e = etat.el * RAD, large = borne(.95 / camera.aspect, 1, 1.9), d = vue.d * 1.12 * large * etat.zoom;
      camera.position.set(0, vue.y + d * Math.sin(e), d * Math.cos(e)); camera.lookAt(0, vue.y, 0);
      porte.rotation.y = etat.az; porte.position.set(0, 0, 0);
    } else {
      camera.fov = 50;
      const e = table.angle * RAD, d = .62 / table.taille * borne(.62 / camera.aspect, 1, 1.35) ** .5;
      camera.position.set(0, d * Math.sin(e), d * Math.cos(e)); camera.lookAt(0, 0, 0);
      porte.rotation.y = table.tour; porte.position.set(table.x, 0, table.z);
    }
    soleil.position.set(porte.position.x - .26, .8, porte.position.z - .2); soleil.target.position.copy(porte.position);
    camera.updateProjectionMatrix();
  }
  function taille() {
    if (!boite) return;
    const w = boite.clientWidth, h = boite.clientHeight; if (!w || !h) return;
    rendu.setSize(w, h, false); camera.aspect = w / h; sale = true;
  }
  const guetteur = new ResizeObserver(taille);

  let avant = 0;
  function image(t) {
    if (!actif) return;
    requestAnimationFrame(image);
    const dt = Math.min(.05, (t - avant) / 1000); avant = t;
    if (mode === 'fiche' && !doigts.size) {
      if (!libre && !calme) { etat.az += dt * .35; sale = true; }
      else if (Math.abs(etat.vAz) > .02) { etat.az += etat.vAz * dt; etat.vAz *= Math.exp(-4 * dt); sale = true; }
    }
    if (sale) { sale = false; cadrer(); rendu.render(scene, camera); }
  }

  /* Gestes */
  const doigts = new Map(), rayon = new THREE.Raycaster(), plan = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), point = new THREE.Vector3();
  const toile = rendu.domElement; let prise = null, ecart = 0, torsion = 0, quand = 0;
  const viser = (e) => {
    const r = toile.getBoundingClientRect();
    rayon.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    return rayon.ray.intersectPlane(plan, point);
  };
  const paire = () => { const [a, b] = [...doigts.values()]; return [Math.hypot(a.x - b.x, a.y - b.y), Math.atan2(b.y - a.y, b.x - a.x)]; };
  const direTaille = () => document.dispatchEvent(new CustomEvent('taille', { detail: table.taille }));
  const saisir = (e) => { const p = viser(e); prise = p ? { x: table.x - p.x, z: table.z - p.z } : null; };
  toile.addEventListener('pointerdown', (e) => {
    toile.setPointerCapture(e.pointerId); doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); libre = true; etat.vAz = 0; quand = e.timeStamp;
    boite.classList.add('touchee');
    if (doigts.size === 2) [ecart, torsion] = paire(); else if (mode === 'table') saisir(e);
  });
  toile.addEventListener('pointermove', (e) => {
    const p = doigts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (doigts.size === 2) {
      const [d, a] = paire(), k = d / (ecart || d); let r = a - torsion; r = Math.atan2(Math.sin(r), Math.cos(r)); ecart = d; torsion = a;
      if (mode === 'fiche') { etat.zoom = borne(etat.zoom / k, .5, 1.3); etat.az -= r; }
      else { table.taille = borne(table.taille * k, .5, 2); table.tour -= r; direTaille(); }
    } else if (mode === 'fiche') {
      etat.az += dx * .009; etat.el = borne(etat.el + dy * .25, 8, 86);
      const dt = Math.max(8, e.timeStamp - quand); quand = e.timeStamp; etat.vAz = borne(dx * .009 / dt * 1000, -6, 6);
    } else if (prise) {
      const v = viser(e); if (v) { table.x = borne(v.x + prise.x, -.6, .6); table.z = borne(v.z + prise.z, -.8, .5); }
    }
    sale = true;
  });
  const lacher = (e) => {
    doigts.delete(e.pointerId);
    if (e.timeStamp - quand > 60) etat.vAz = 0;
    if (mode === 'table' && doigts.size === 1) { const [q] = doigts.values(); saisir({ clientX: q.x, clientY: q.y }); }
  };
  toile.addEventListener('pointerup', lacher); toile.addEventListener('pointercancel', lacher);
  toile.addEventListener('wheel', (e) => {
    e.preventDefault(); const k = Math.exp(e.deltaY * .001);
    if (mode === 'fiche') etat.zoom = borne(etat.zoom * k, .5, 1.3); else { table.taille = borne(table.taille / k, .5, 2); direTaille(); }
    sale = true;
  }, { passive: false });

  return {
    async poser(cible, m, plat, url, avance) {
      if (boite !== cible) { guetteur.disconnect(); boite = cible; cible.prepend(toile); guetteur.observe(cible); }
      mode = m; vue = plat.vue; doigts.clear(); porte.clear();
      Object.assign(etat, { az: 0, el: vue.a, zoom: 1, vAz: 0 }); libre = false;
      taille(); cadrer(); rendu.render(scene, camera);
      const o = await charger(url, avance);
      if (boite !== cible || vue !== plat.vue || mode !== m) return;
      porte.clear(); porte.add(o); sale = true;
      if (!actif) { actif = true; avant = performance.now(); requestAnimationFrame(image); }
    },
    regler({ taille: t, angle, tour }) { if (t) table.taille = t; if (angle) table.angle = angle; if (tour) table.tour += tour; sale = true; },
    pause() { actif = false; porte.clear(); },
  };
}
