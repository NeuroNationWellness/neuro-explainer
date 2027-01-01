import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { BRAIN_GROUPS } from './data/education.js';

const COLORS = {
  skin: 0xe6c2b0,
  skeleton: 0xf2efe6,
  muscles: 0xb5524a,
  nervous: 0xe0b13a,
  brain: 0xd7b7a4,
  highlight: 0x1f8a70,
  warn: 0xc46b2c,
};

function asset(path) {
  return new URL(path, window.location.href).href;
}

export function createViewer({ canvas, onPick, onHover, onStatus }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd5e0e3);
  scene.fog = new THREE.Fog(0xd5e0e3, 4.5, 9);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 40);
  camera.position.set(0.7, 1.15, 2.3);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.target.set(0, 1.05, 0);
  controls.maxDistance = 6;
  controls.minDistance = 0.15;

  scene.add(new THREE.HemisphereLight(0xf7f1e6, 0x8aa0a6, 1.05));
  const key = new THREE.DirectionalLight(0xfff6ea, 1.35);
  key.position.set(2.2, 3.4, 2.4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd5e7ee, 0.45);
  fill.position.set(-2.4, 1.2, -1.5);
  scene.add(fill);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(1.4, 48),
    new THREE.MeshStandardMaterial({ color: 0xc5d2d4, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const root = new THREE.Group();
  scene.add(root);

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath(asset('./draco/'));
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);

  const state = {
    layers: {},
    brainMeshes: [],
    bodyMeshes: {},
    earRoot: null,
    catalog: null,
    highlight: new THREE.Group(),
    pathGroup: new THREE.Group(),
    sceneProps: new THREE.Group(),
    spin: false,
    view: 'body',
    ready: false,
    savedOpacity: new Map(),
    camAnim: null,
    sceneClock: null,
  };
  root.add(state.highlight);
  root.add(state.pathGroup);
  root.add(state.sceneProps);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function resize() {
    const w = canvas.clientWidth || canvas.parentElement.clientWidth;
    const h = canvas.clientHeight || canvas.parentElement.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  }

  function materialFor(kind) {
    const color = COLORS[kind] || 0xcccccc;
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: kind === 'skin' ? 0.55 : 0.48,
      metalness: 0.02,
      transparent: kind === 'skin' || kind === 'skeleton',
      opacity: kind === 'skin' ? 0.16 : kind === 'skeleton' ? 0.18 : 1,
      depthWrite: kind !== 'skin',
      side: THREE.DoubleSide,
    });
    return mat;
  }

  function brainColor(cat) {
    const map = {
      cortex: 0xd9b3a4,
      cerebellum: 0xc9a08f,
      brainstem: 0xc4a090,
      deep_grey: 0xb98478,
      diencephalon: 0xc49286,
      ventricles: 0x8fb4c4,
      cranial_nerves: 0xe0c15a,
      tracts: 0xd8c48a,
      arteries: 0xb5524a,
      veins_sinuses: 0x5d7f99,
      white_matter: 0xefe6d8,
      meninges_dura: 0xd9d0c4,
    };
    return map[cat] || 0xd7b7a4;
  }

  async function load() {
    onStatus?.('Loading body and brain…');
    const catalog = await fetch(asset('./data/body-catalog.json')).then((r) => r.json());
    state.catalog = catalog;
    const nameById = {};
    for (const list of Object.values(catalog)) {
      for (const part of list) nameById[part.id] = part;
    }
    state.nameById = nameById;

    const [brainGltf, earGltf, ...bodyGltfs] = await Promise.all([
      loader.loadAsync(asset('./models/brain.glb')),
      loader.loadAsync(asset('./models/inner-ear.glb')),
      loader.loadAsync(asset('./models/skin.glb')),
      loader.loadAsync(asset('./models/skeleton.glb')),
      loader.loadAsync(asset('./models/muscles.glb')),
      loader.loadAsync(asset('./models/nervous.glb')),
    ]);

    const bodyKinds = ['skin', 'skeleton', 'muscles', 'nervous'];
    bodyGltfs.forEach((gltf, i) => {
      const kind = bodyKinds[i];
      const group = new THREE.Group();
      group.name = kind;
      gltf.scene.traverse((obj) => {
        if (!obj.isMesh) return;
        obj.material = materialFor(kind);
        obj.userData.kind = kind;
        const extras = obj.userData?.humanBody || gltf.scene.userData?.humanBody;
        // extras live on the node; GLTFLoader copies node extras to userData in recent three? 
        obj.userData.parts = null;
        obj.castShadow = false;
      });
      // read parts from gltf parser json via scene children userData
      gltf.scene.traverse((obj) => {
        if (obj.userData?.humanBody?.parts) {
          obj.traverse((child) => {
            if (child.isMesh) child.userData.parts = obj.userData.humanBody.parts;
          });
        }
      });
      group.add(gltf.scene);
      group.visible = kind !== 'muscles';
      root.add(group);
      state.layers[kind] = group;
      state.bodyMeshes[kind] = [];
      group.traverse((obj) => {
        if (obj.isMesh) state.bodyMeshes[kind].push(obj);
      });
    });

    const brainGroup = new THREE.Group();
    brainGroup.name = 'brain';
    brainGltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const cat = obj.userData.bx_cat || 'cortex';
      const hideDefault = ['arteries', 'veins_sinuses', 'tracts', 'meninges_dura', 'white_matter'].includes(cat);
      obj.material = new THREE.MeshStandardMaterial({
        color: brainColor(cat),
        roughness: 0.46,
        metalness: 0.03,
        transparent: cat === 'cortex',
        opacity: cat === 'cortex' ? 0.92 : 1,
      });
      obj.userData.kind = 'brain';
      obj.userData.label = obj.userData.bx_label || obj.name;
      obj.userData.cat = cat;
      obj.visible = !hideDefault && cat !== 'cranial_nerves';
      obj.userData.defaultVisible = obj.visible;
      state.brainMeshes.push(obj);
    });
    brainGroup.add(brainGltf.scene);
    root.add(brainGroup);
    state.layers.brain = brainGroup;

    // Always fit the atlas brain into the cranial cavity of this body model.
    const brainBox = new THREE.Box3().setFromObject(brainGroup);
    const brainSize = brainBox.getSize(new THREE.Vector3());
    const targetHeight = 0.23;
    const scale = targetHeight / Math.max(brainSize.y, 0.001);
    brainGroup.scale.setScalar(scale);
    const fitted = new THREE.Box3().setFromObject(brainGroup);
    const c = fitted.getCenter(new THREE.Vector3());
    brainGroup.position.set(-c.x, 1.635 - c.y, 0.012 - c.z);

    const earGroup = new THREE.Group();
    earGroup.name = 'ear';
    earGltf.scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const label = obj.name || obj.parent?.name || 'Inner ear';
      const low = label.toLowerCase();
      if (!obj.geometry.getAttribute('normal')) obj.geometry.computeVertexNormals();
      const bone = low.includes('temporal bone') || low.includes('dura') || low.includes('canal wall');
      obj.material = new THREE.MeshStandardMaterial({
        color: low.includes('nerve') ? 0xe0c15a : low.includes('scala') || low.includes('vestibule') ? 0xd08a78 : 0xe6d3c4,
        roughness: 0.45,
        metalness: 0.02,
        transparent: bone,
        opacity: bone ? 0.18 : 1,
        side: THREE.DoubleSide,
        depthWrite: !bone,
      });
      obj.userData.kind = 'ear';
      obj.userData.label = label;
      if (low.includes('carotid') || low.includes('dura')) obj.visible = false;
    });
    earGroup.add(earGltf.scene);
    const earBox = new THREE.Box3().setFromObject(earGroup);
    const earSize = earBox.getSize(new THREE.Vector3());
    const earScale = 0.12 / Math.max(earSize.x, earSize.y, earSize.z, 0.001);
    earGroup.scale.setScalar(earScale);
    const fittedEar = new THREE.Box3().setFromObject(earGroup);
    const ec = fittedEar.getCenter(new THREE.Vector3());
    earGroup.position.set(0.07 - ec.x, 1.60 - ec.y, 0.0 - ec.z);
    earGroup.visible = false;
    root.add(earGroup);
    state.layers.ear = earGroup;
    state.earRoot = earGroup;

    state.ready = true;
    onStatus?.('');
    setView('body');
  }

  function setLayer(id, on) {
    if (id === 'cranial') {
      for (const mesh of state.brainMeshes) {
        if (mesh.userData.cat === 'cranial_nerves') {
          mesh.visible = on;
          mesh.userData.defaultVisible = on;
        }
      }
      return;
    }
    if (state.layers[id]) state.layers[id].visible = on;
  }

  function visibleMeshes() {
    const meshes = [];
    root.traverse((obj) => {
      if (obj.isMesh && obj.visible && obj.parent) {
        let p = obj;
        let vis = true;
        while (p) {
          if (p.visible === false) vis = false;
          p = p.parent;
        }
        if (vis && obj !== ground) meshes.push(obj);
      }
    });
    return meshes.filter((m) => m !== ground);
  }

  function pickAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(visibleMeshes(), false);
    if (!hits.length) return null;
    const hit = hits[0];
    const mesh = hit.object;
    if (mesh.userData.kind === 'brain') {
      return {
        kind: 'brain',
        name: mesh.userData.label,
        side: mesh.userData.bx_side,
        cat: mesh.userData.cat,
        mesh,
      };
    }
    if (mesh.userData.kind === 'ear') {
      return { kind: 'ear', name: mesh.userData.label, mesh };
    }
    const parts = mesh.userData.parts;
    const attr = mesh.geometry.getAttribute('_PART') || mesh.geometry.getAttribute('_part');
    if (parts && attr && hit.face) {
      const index = attr.getX(hit.face.a);
      const id = parts[index];
      const meta = state.nameById[id] || { name: id, system: mesh.userData.kind };
      return { kind: mesh.userData.kind, id, name: meta.name, system: meta.system, method: meta.method, mesh, partIndex: index };
    }
    return { kind: mesh.userData.kind, name: mesh.userData.kind, mesh };
  }

  function clearHighlight() {
    while (state.highlight.children.length) {
      const child = state.highlight.children.pop();
      child.geometry?.dispose?.();
      child.material?.dispose?.();
    }
  }

  function addOverlayFromMesh(mesh, predicate, color) {
    const geom = mesh.geometry;
    const pos = geom.getAttribute('position');
    const index = geom.getIndex();
    const part = geom.getAttribute('_PART') || geom.getAttribute('_part');
    const positions = [];
    const triCount = index ? index.count / 3 : pos.count / 3;
    for (let t = 0; t < triCount; t++) {
      const ia = index ? index.getX(t * 3) : t * 3;
      const ib = index ? index.getX(t * 3 + 1) : t * 3 + 1;
      const ic = index ? index.getX(t * 3 + 2) : t * 3 + 2;
      const partIndex = part ? part.getX(ia) : -1;
      if (!predicate(partIndex, mesh)) continue;
      positions.push(pos.getX(ia), pos.getY(ia), pos.getZ(ia));
      positions.push(pos.getX(ib), pos.getY(ib), pos.getZ(ib));
      positions.push(pos.getX(ic), pos.getY(ic), pos.getZ(ic));
    }
    if (!positions.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(
      g,
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        roughness: 0.4,
        transparent: true,
        opacity: 0.92,
        depthTest: true,
      })
    );
    mesh.updateWorldMatrix(true, false);
    m.applyMatrix4(mesh.matrixWorld);
    state.highlight.add(m);
  }

  function highlightBrain(matchFn, color = COLORS.highlight) {
    for (const mesh of state.brainMeshes) {
      if (!matchFn(mesh)) continue;
      const clone = mesh.clone();
      clone.material = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.28,
        roughness: 0.4,
        transparent: true,
        opacity: 0.95,
      });
      mesh.updateWorldMatrix(true, false);
      clone.applyMatrix4(mesh.matrixWorld);
      // clone already has local transform; reset and use world
      clone.position.set(0, 0, 0);
      clone.quaternion.identity();
      clone.scale.set(1, 1, 1);
      clone.applyMatrix4(mesh.matrixWorld);
      state.highlight.add(clone);
      mesh.visible = true;
    }
    state.layers.brain.visible = true;
  }

  function labelsForGroups(groupIds) {
    const labels = new Set();
    const cats = new Set();
    for (const id of groupIds || []) {
      const g = BRAIN_GROUPS[id];
      if (!g) continue;
      (g.labels || []).forEach((l) => labels.add(g.side ? `${l}::${g.side}` : l));
      (g.cats || []).forEach((c) => cats.add(c));
    }
    return { labels, cats };
  }

  function bodyPredicate(tokens, sciSegs) {
    const want = new Set(tokens || []);
    return (partIndex, mesh) => {
      const parts = mesh.userData.parts;
      if (!parts) return false;
      const id = parts[partIndex];
      const meta = state.nameById[id];
      const name = (meta?.name || id || '').toLowerCase();
      if (want.has('cord-all') && name.includes('segment of spinal cord')) return true;
      if (want.has('cord-level') && sciSegs?.some((s) => name.startsWith(s.toLowerCase() + ' segment'))) return true;
      if (want.has('nerves-legs') && /(sciatic|femoral nerve|tibial|fibular|cauda)/.test(name)) return true;
      if (want.has('nerves-arms') && /(median nerve|ulnar|radial nerve|brachial plexus)/.test(name)) return true;
      if (want.has('muscles-legs') && /(femoris|gluteus|gastrocnemius|tibialis|soleus|vastus|iliopsoas|psoas)/.test(name)) return true;
      if (want.has('muscles-arms') && /(biceps brachii|deltoid|triceps|brachialis)/.test(name)) return true;
      if (want.has('muscles-all') && mesh.userData.kind === 'muscles') return true;
      return false;
    };
  }

  function showSelection(sel) {
    clearHighlight();
    if (!sel) return;
    if (sel.kind === 'brain' && sel.mesh) {
      highlightBrain((m) => m === sel.mesh || m.userData.label === sel.name);
    } else if (sel.kind === 'ear' && sel.mesh) {
      const clone = sel.mesh.clone();
      clone.material = new THREE.MeshStandardMaterial({ color: COLORS.highlight, emissive: COLORS.highlight, emissiveIntensity: 0.3 });
      sel.mesh.updateWorldMatrix(true, false);
      clone.position.set(0, 0, 0);
      clone.quaternion.identity();
      clone.scale.set(1, 1, 1);
      clone.applyMatrix4(sel.mesh.matrixWorld);
      state.highlight.add(clone);
    } else if (sel.partIndex != null) {
      for (const mesh of state.bodyMeshes[sel.kind] || []) {
        addOverlayFromMesh(mesh, (idx) => idx === sel.partIndex, COLORS.highlight);
      }
    }
  }

  function showTeachingHighlight({ brain = [], body = [], ear = false, sciSegs = null }) {
    clearHighlight();
    const { labels, cats } = labelsForGroups(brain);
    if (labels.size || cats.size) {
      highlightBrain((m) => labels.has(m.userData.label) || labels.has(`${m.userData.label}::${m.userData.bx_side}`) || cats.has(m.userData.cat), COLORS.warn);
    }
    if (body.length) {
      state.layers.nervous.visible = true;
      if (body.some((b) => b.startsWith('muscles'))) state.layers.muscles.visible = true;
      const pred = bodyPredicate(body, sciSegs);
      for (const kind of ['nervous', 'muscles']) {
        for (const mesh of state.bodyMeshes[kind] || []) addOverlayFromMesh(mesh, pred, COLORS.warn);
      }
    }
    if (ear) {
      state.layers.ear.visible = true;
    }
  }

  function setView(view) {
    state.view = view;
    if (view === 'brain' || view === 'midbrain') {
      camera.position.set(view === 'midbrain' ? 0.10 : 0.18, view === 'midbrain' ? 1.60 : 1.66, view === 'midbrain' ? 0.18 : 0.38);
      controls.target.set(0, view === 'midbrain' ? 1.60 : 1.64, 0.01);
      state.layers.brain.visible = true;
      if (state.layers.skin) state.layers.skin.visible = false;
      if (state.layers.skeleton) state.layers.skeleton.visible = false;
      if (state.layers.nervous) state.layers.nervous.visible = false;
      if (state.layers.muscles) state.layers.muscles.visible = false;
      if (state.layers.ear) state.layers.ear.visible = false;
    } else if (view === 'ear') {
      for (const id of ['skin', 'skeleton', 'muscles', 'nervous', 'brain']) {
        if (state.layers[id]) state.layers[id].visible = false;
      }
      state.layers.ear.visible = true;
      const box = new THREE.Box3().setFromObject(state.layers.ear);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const dist = Math.max(size.x, size.y, size.z) * 2.4;
      camera.position.set(center.x + dist * 0.7, center.y + dist * 0.25, center.z + dist);
      controls.target.copy(center);
    } else {
      camera.position.set(0.85, 1.15, 2.35);
      controls.target.set(0, 1.0, 0);
      if (state.layers.skin) state.layers.skin.visible = true;
      if (state.layers.skeleton) state.layers.skeleton.visible = true;
      if (state.layers.nervous) state.layers.nervous.visible = true;
      for (const mesh of state.brainMeshes) mesh.visible = mesh.userData.defaultVisible !== false;
    }
    controls.update();
  }

  function flyTo(view, seconds = 1.6) {
    const fromPos = camera.position.clone();
    const fromTarget = controls.target.clone();
    setView(view);
    const toPos = camera.position.clone();
    const toTarget = controls.target.clone();
    camera.position.copy(fromPos);
    controls.target.copy(fromTarget);
    state.camAnim = { t: 0, dur: seconds, fromPos, toPos, fromTarget, toTarget };
  }

  function setBackground(mode) {
    if (mode === 'dark') {
      scene.background = new THREE.Color(0x102026);
      scene.fog = new THREE.Fog(0x102026, 4.5, 9);
      ground.visible = false;
    } else if (mode === 'light') {
      scene.background = new THREE.Color(0xf4f1ea);
      scene.fog = null;
      ground.visible = false;
    } else if (mode === 'green') {
      scene.background = new THREE.Color(0x00b140);
      scene.fog = null;
      ground.visible = false;
    } else {
      scene.background = new THREE.Color(0xd5e0e3);
      scene.fog = new THREE.Fog(0xd5e0e3, 4.5, 9);
      ground.visible = true;
    }
  }

  function clearSceneProps() {
    while (state.sceneProps.children.length) {
      const child = state.sceneProps.children.pop();
      child.traverse?.((obj) => {
        obj.geometry?.dispose?.();
        if (obj.material) obj.material.dispose?.();
      });
    }
  }

  function restoreBrainLook() {
    for (const mesh of state.brainMeshes) {
      const saved = state.savedOpacity.get(mesh);
      if (!saved) continue;
      mesh.material.opacity = saved.opacity;
      mesh.material.transparent = saved.transparent;
      mesh.material.emissiveIntensity = saved.emissive;
    }
    state.savedOpacity.clear();
  }

  function dimBrainGroups(groupIds) {
    restoreBrainLook();
    if (!groupIds?.length) return;
    const { labels, cats } = labelsForGroups(groupIds);
    for (const mesh of state.brainMeshes) {
      if (!(labels.has(mesh.userData.label) || labels.has(`${mesh.userData.label}::${mesh.userData.bx_side}`) || cats.has(mesh.userData.cat))) continue;
      state.savedOpacity.set(mesh, {
        opacity: mesh.material.opacity,
        transparent: mesh.material.transparent,
        emissive: mesh.material.emissiveIntensity || 0,
      });
      mesh.material.transparent = true;
      mesh.material.opacity = 0.28;
    }
  }

  function mat(color, emissive = 0.35) {
    return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: emissive, roughness: 0.4 });
  }

  function addProp(name) {
    if (name === 'floor-line') {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.008, 0.02), mat(0xf2c14e, 0.8));
      line.position.set(0, 0.01, 0.16);
      state.sceneProps.add(line);
    }
    if (name === 'visual-route') {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 1.64, 0.06),
        new THREE.Vector3(0.0, 1.58, -0.04),
        new THREE.Vector3(0.02, 1.66, 0.02),
      ]);
      state.sceneProps.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.006, 8, false), mat(0x3ec6b0, 0.7)));
    }
    if (name === 'foot-lift') {
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 12), mat(0x3ec6b0, 0.6));
      foot.name = 'foot-lift';
      foot.position.set(0.07, 0.04, 0.08);
      state.sceneProps.add(foot);
    }
    if (name === 'volume-knob') {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 24), mat(0xc47b2b, 0.4));
      knob.rotation.x = Math.PI / 2;
      knob.position.set(0.12, 1.58, 0.08);
      knob.name = 'volume-knob';
      state.sceneProps.add(knob);
    }
    if (name === 'fall-scene' || name === 'pull-red' || name === 'guide-green') {
      if (!state.sceneProps.getObjectByName('fallen')) {
        const fallen = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.22, 4, 8), mat(0x8aa0a8, 0.1));
        fallen.rotation.z = Math.PI / 2;
        fallen.position.set(0.28, 0.08, 0.2);
        fallen.name = 'fallen';
        const helper = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.28, 4, 8), mat(0x1d4e5f, 0.1));
        helper.position.set(0.28, 0.28, 0.38);
        helper.name = 'helper';
        state.sceneProps.add(fallen, helper);
      }
      if (name === 'pull-red') {
        const spine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.03), mat(0xa33b32, 0.7));
        spine.position.set(0.28, 0.32, 0.38);
        state.sceneProps.add(spine);
      }
      if (name === 'guide-green') {
        const spine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.03), mat(0x2f8f62, 0.7));
        spine.position.set(0.28, 0.32, 0.38);
        state.sceneProps.add(spine);
      }
    }
    if (name === 'gaze-down-fail' || name === 'missing-step' || name === 'tip-back') {
      const ray = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.18), mat(0xc47b2b, 0.5));
      ray.position.set(0, 1.62, 0.12);
      ray.rotation.x = name === 'gaze-down-fail' ? 0.15 : 0.7;
      state.sceneProps.add(ray);
      if (name !== 'gaze-down-fail') {
        const com = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 10), mat(0xa33b32, 0.6));
        com.position.set(0, 1.05, name === 'tip-back' ? -0.08 : 0);
        state.sceneProps.add(com);
      }
    }
    if (name === 'sprout' || name === 'path-bright') {
      for (let i = 0; i < 5; i++) {
        const link = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), mat(name === 'path-bright' ? 0xf2c14e : 0x3ec6b0, 0.7));
        link.position.set(0.03 + i * 0.012, 1.64, 0.04);
        state.sceneProps.add(link);
      }
    }
    if (name === 'reflex-loop') {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.06, 0.2, 0.02),
        new THREE.Vector3(0.02, 0.7, -0.04),
        new THREE.Vector3(0.05, 0.22, 0.03),
      ]);
      state.sceneProps.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.005, 6, false), mat(0xc47b2b, 0.6)));
    }
    if (name === 'shoulder-drop') {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 12), mat(0xa33b32, 0.5));
      ball.position.set(0.16, 1.34, 0.02);
      state.sceneProps.add(ball);
    }
    if (name === 'toe-drag') {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), mat(0xa33b32, 0.5));
      toe.position.set(0.08, 0.03, 0.12);
      state.sceneProps.add(toe);
    }
    if (name === 'blood-pool') {
      const pool = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), mat(0xa33b32, 0.35));
      pool.scale.set(1, 1.6, 1);
      pool.position.set(0.06, 0.28, 0.02);
      state.sceneProps.add(pool);
    }
    if (name === 'cord-complete' || name === 'cord-incomplete') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24), mat(0xe8d7c8, 0.05));
      disc.rotation.x = Math.PI / 2;
      disc.position.set(0.35, 1.2, 0.2);
      state.sceneProps.add(disc);
      const gap = new THREE.Mesh(
        new THREE.BoxGeometry(name === 'cord-complete' ? 0.12 : 0.05, 0.012, 0.03),
        mat(name === 'cord-complete' ? 0xa33b32 : 0x2f8f62, 0.5)
      );
      gap.position.set(0.35, 1.2, 0.22);
      state.sceneProps.add(gap);
    }
    if (name === 'dying-back') {
      const fade = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), mat(0xa33b32, 0.45));
      fade.position.set(0.08, 0.06, 0.08);
      state.sceneProps.add(fade);
    }
    if (name === 'crystals') {
      for (let i = 0; i < 6; i++) {
        const c = new THREE.Mesh(new THREE.SphereGeometry(0.004, 6, 6), mat(0xf4efe6, 0.2));
        c.position.set(0.06 + i * 0.004, 1.62, 0.01);
        state.sceneProps.add(c);
      }
    }
    if (name === 'left-neglect') {
      const plate = new THREE.Mesh(new THREE.CircleGeometry(0.08, 20), mat(0xf4efe6, 0.05));
      plate.rotation.x = -Math.PI / 2;
      plate.position.set(0, 0.9, 0.25);
      const miss = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), mat(0xa33b32, 0.3));
      miss.rotation.x = -Math.PI / 2;
      miss.position.set(-0.04, 0.905, 0.25);
      state.sceneProps.add(plate, miss);
    }
    if (name === 'small-scale') {
      const small = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.08), mat(0xc47b2b, 0.4));
      small.position.set(0.05, 0.02, 0.14);
      state.sceneProps.add(small);
    }
    if (name === 'alien-hand') {
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), mat(0xc47b2b, 0.5));
      hand.name = 'alien-hand';
      hand.position.set(0.22, 0.9, 0.05);
      state.sceneProps.add(hand);
    }
    if (name === 'big-ventricles') {
      state.layers.brain.visible = true;
    }
  }

  function applyBeat(beat) {
    clearSceneProps();
    restoreBrainLook();
    if (beat.layers) {
      for (const [id, on] of Object.entries(beat.layers)) setLayer(id, on);
    }
    if (beat.view) flyTo(beat.view, 1.8);
    if (beat.highlight) showTeachingHighlight(beat.highlight);
    if (beat.dim) dimBrainGroups(beat.dim);
    (beat.props || []).forEach(addProp);
  }

  function startSceneClock(sceneDef, onBeat) {
    state.sceneClock = { def: sceneDef, t: 0, playing: true, lastBeat: -1, onBeat };
  }

  function pauseSceneClock(paused) {
    if (state.sceneClock) state.sceneClock.playing = !paused;
  }

  function stepSceneClock() {
    if (!state.sceneClock) return;
    const beats = state.sceneClock.def.beats;
    const next = Math.min(beats.length - 1, state.sceneClock.lastBeat + 1);
    state.sceneClock.t = beats[next].t;
    state.sceneClock.lastBeat = next - 1;
  }

  function stopSceneClock() {
    state.sceneClock = null;
    clearSceneProps();
    restoreBrainLook();
  }

  function setSpin(on) {
    state.spin = on;
    controls.autoRotate = on;
    controls.autoRotateSpeed = 0.7;
  }

  let pathT = 0;
  let pathPlaying = false;
  let pathCurve = null;
  let breakMarker = null;

  function playPathway(breakAt) {
    while (state.pathGroup.children.length) {
      const c = state.pathGroup.children.pop();
      c.geometry?.dispose?.();
      c.material?.dispose?.();
    }
    const pts = [
      new THREE.Vector3(0.02, 1.66, 0.02),
      new THREE.Vector3(0.0, 1.58, -0.01),
      new THREE.Vector3(0.0, 1.35, -0.04),
      new THREE.Vector3(0.0, 1.05, -0.05),
      new THREE.Vector3(0.04, 0.85, -0.02),
      new THREE.Vector3(0.06, 0.45, 0.0),
      new THREE.Vector3(0.07, 0.18, 0.02),
    ];
    pathCurve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(pathCurve, 80, 0.006, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x1d4e5f, emissive: 0x1d4e5f, emissiveIntensity: 0.2 })
    );
    state.pathGroup.add(tube);
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.016, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf2c14e, emissive: 0xc47b2b, emissiveIntensity: 0.6 })
    );
    bead.name = 'bead';
    state.pathGroup.add(bead);
    const breakMap = { brain: 0.08, basal: 0.12, motor: 0.1, cerebellum: 0.16, brainstem: 0.2, ear: 0.14, cord: 0.42, nerve: 0.68 };
    const tBreak = breakMap[breakAt] ?? null;
    if (tBreak != null) {
      breakMarker = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xa33b32, emissive: 0xa33b32, emissiveIntensity: 0.4 })
      );
      breakMarker.position.copy(pathCurve.getPoint(tBreak));
      state.pathGroup.add(breakMarker);
    }
    state.layers.nervous.visible = true;
    state.layers.brain.visible = true;
    pathT = 0;
    pathPlaying = true;
    setView('body');
  }

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    if (state.camAnim) {
      state.camAnim.t += 0.016;
      const k = Math.min(1, state.camAnim.t / state.camAnim.dur);
      const e = k * k * (3 - 2 * k);
      camera.position.lerpVectors(state.camAnim.fromPos, state.camAnim.toPos, e);
      controls.target.lerpVectors(state.camAnim.fromTarget, state.camAnim.toTarget, e);
      if (k >= 1) state.camAnim = null;
    }
    if (pathPlaying && pathCurve) {
      pathT += 0.0045;
      if (pathT > 1) pathT = 0;
      const bead = state.pathGroup.getObjectByName('bead');
      if (bead) bead.position.copy(pathCurve.getPoint(pathT));
    }
    const foot = state.sceneProps.getObjectByName('foot-lift');
    if (foot) foot.position.y = 0.04 + Math.abs(Math.sin(performance.now() / 700)) * 0.05;
    const hand = state.sceneProps.getObjectByName('alien-hand');
    if (hand) hand.position.x = 0.22 + Math.sin(performance.now() / 800) * 0.03;
    if (state.sceneClock?.playing) {
      state.sceneClock.t += 0.016;
      const beats = state.sceneClock.def.beats;
      let idx = 0;
      for (let i = 0; i < beats.length; i++) if (state.sceneClock.t >= beats[i].t) idx = i;
      if (idx !== state.sceneClock.lastBeat) {
        state.sceneClock.lastBeat = idx;
        applyBeat(beats[idx]);
        state.sceneClock.onBeat?.(beats[idx], state.sceneClock.def);
      }
      if (state.sceneClock.t >= state.sceneClock.def.duration) state.sceneClock.playing = false;
    }
    renderer.render(scene, camera);
  }

  let down = null;
  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down = null;
    if (Math.hypot(dx, dy) > 6) return;
    const sel = pickAt(e.clientX, e.clientY);
    if (sel) onPick?.(sel);
  });
  canvas.addEventListener('pointermove', (e) => {
    const sel = pickAt(e.clientX, e.clientY);
    onHover?.(sel);
  });

  window.addEventListener('resize', resize);
  resize();
  animate();

  return {
    load,
    setLayer,
    setView,
    setSpin,
    showSelection,
    showTeachingHighlight,
    clearHighlight,
    playPathway,
    setBackground,
    applyBeat,
    startSceneClock,
    pauseSceneClock,
    stepSceneClock,
    stopSceneClock,
    flyTo,
    resize,
    isReady: () => state.ready,
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl') || c.getContext('webgl2'));
  } catch {
    return false;
  }
}
