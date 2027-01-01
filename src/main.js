import './styles.css';
import {
  CONDITIONS,
  CREDITS_HTML,
  EXERCISES,
  GROUP_CARDS,
  LAYERS,
  SCI_LEVELS,
  SYMPTOMS,
  fallbackCard,
} from './data/education.js';
import { SCENES } from './data/scenes.js';
import { createViewer, webglAvailable } from './viewer.js';

const $ = (id) => document.getElementById(id);

const canvas = $('scene');
const statusEl = $('load-status');
const cardEl = $('info-card');
const hoverEl = $('hover-label');

let viewer = null;
let catalog = null;
let currentScene = null;

function cardHtml(data, kicker = 'Structure') {
  return `
    <p class="card-kicker">${kicker}</p>
    <h2>${data.title}</h2>
    <h3>What does it do?</h3>
    <p>${data.does}</p>
    <h3>What may you notice if it is affected?</h3>
    <p>${data.notice || ''}</p>
    <h3>How can exercise and practice help?</h3>
    <p>${data.help || ''}</p>
  `;
}

function conditionHtml(cond, sciLabel) {
  const level = sciLabel ? `<p><strong>Level shown:</strong> ${sciLabel}. Areas below this level may be affected. This is a teaching sketch, not a diagnosis.</p>` : '';
  return `
    <p class="card-kicker">Condition</p>
    <h2>${cond.question || cond.name}</h2>
    <p>${cond.name}</p>
    ${level}
    <h3>What is happening?</h3>
    <p>${cond.happening}</p>
    <h3>What are common signs?</h3>
    <ul>${cond.signs.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h3>What can help?</h3>
    <ul>${cond.help.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h3>What can you ask your doctor or clinician?</h3>
    <ul>${cond.questions.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h3>What practice types are often taught?</h3>
    <ul>${cond.exercises.map((id) => `<li>${EXERCISES.find((e) => e.id === id)?.name || id}</li>`).join('')}</ul>
  `;
}

function showCard(html) {
  cardEl.innerHTML = html;
}

function setCaptions(title, lines) {
  $('record-title').textContent = title;
  $('record-line1').textContent = lines[0] || '';
  $('record-line2').textContent = lines[1] || '';
  $('record-line3').textContent = lines[2] || '';
  $('record-line2').hidden = !lines[1];
  $('record-line3').hidden = !lines[2];
  $('rec-title').value = title;
  $('rec-c1').value = lines[0] || '';
  $('rec-c2').value = lines[1] || '';
  $('rec-c3').value = lines[2] || '';
}

function groupCardForBrain(label) {
  const direct = {
    'Precentral gyrus': 'motor',
    'Postcentral gyrus': 'sensory',
    'Substantia nigra': 'nigra',
    'Vestibular nerve': 'vestibularNerve',
  };
  if (direct[label]) return GROUP_CARDS[direct[label]];
  if (/gyrus|sulcus|pole|cuneus|precuneus|hippocampus/i.test(label)) {
    if (/frontal|precentral|orbital|rectus|frontopolar/i.test(label)) return { ...GROUP_CARDS.frontal, title: `What is the ${label}?` };
    if (/parietal|postcentral|supramarginal|angular|precuneus/i.test(label)) return { ...GROUP_CARDS.parietal, title: `What is the ${label}?` };
    if (/temporal|hippocampus|parahippocampal/i.test(label)) return { ...GROUP_CARDS.temporal, title: `What is the ${label}?` };
    if (/occipital|cuneus|lingual/i.test(label)) return { ...GROUP_CARDS.occipital, title: `What is the ${label}?` };
  }
  if (/cerebell|vermis|flocculus|lobule/i.test(label)) return { ...GROUP_CARDS.cerebellum, title: `What is the ${label}?` };
  if (/pons|medulla|midbrain|colliculus|olive/i.test(label)) return { ...GROUP_CARDS.brainstem, title: `What is the ${label}?` };
  if (/caudate|putamen|pallidus|nigra|subthalamic/i.test(label)) return { ...GROUP_CARDS.basal, title: `What is the ${label}?` };
  if (/thalam/i.test(label)) return { ...GROUP_CARDS.thalamus, title: `What is the ${label}?` };
  if (/ventricle|choroid/i.test(label)) return { ...GROUP_CARDS.ventricles, title: `What is the ${label}?` };
  if (/nerve/i.test(label)) return { ...GROUP_CARDS.cranial, title: `What is the ${label}?` };
  return fallbackCard(label, 'brain');
}

function onPick(sel) {
  viewer?.showSelection(sel);
  if (sel.kind === 'brain') {
    const rich = groupCardForBrain(sel.name);
    showCard(cardHtml({ ...rich, title: sel.side && sel.side !== 'median' ? `${rich.title} (${sel.side})` : rich.title }));
  } else if (sel.kind === 'ear') {
    const isNerve = /nerve/i.test(sel.name);
    showCard(cardHtml({
      title: `What is the ${sel.name}?`,
      does: isNerve
        ? 'This nerve carries hearing or balance signals from the inner ear toward the brain.'
        : 'This is part of the inner or middle ear. The inner ear helps with hearing and balance.',
      notice: 'If the balance part is affected, a person may feel dizzy or unsteady. If the hearing part is affected, sounds may be harder to catch.',
      help: 'A clinician can test the ear and balance system. Gaze and balance practice may help when it is safe.',
    }, 'Inner ear'));
  } else if (/spinal cord/i.test(sel.name)) {
    showCard(cardHtml({
      title: `What is the ${sel.name}?`,
      does: 'This segment of the spinal cord carries signals between the brain and the nerves for a band of the body.',
      notice: 'If a cord segment is injured, feeling or movement below that level may change. The exact change depends on the injury.',
      help: 'Care starts with medical care from a doctor. Practice can help with mobility, equipment, skin safety, and daily tasks.',
    }, 'Spinal cord'));
  } else if (/nerve|plexus|cauda/i.test(sel.name)) {
    const extra = sel.method === 'drawn' ? ' This nerve path was drawn to show a typical course. It is not a scan.' : '';
    showCard(cardHtml({
      title: `What is the ${sel.name}?`,
      does: `${sel.name} carries signals to or from muscles and skin.${extra}`,
      notice: 'If this nerve is affected, the area it serves may feel numb, weak, painful, or tingly.',
      help: 'Exercise and practice may include balance work and daily tasks that fit the person.',
    }, 'Nerve'));
  } else if (sel.kind === 'muscles') {
    showCard(cardHtml({
      title: `What does the ${sel.name} do?`,
      does: `${sel.name} is a muscle. It pulls on bone to help the body move or hold a position.`,
      notice: 'If the muscle or its nerve is affected, the movement may feel weak, stiff, or hard to control.',
      help: 'Practice of real tasks can help a muscle work with the brain and nerve again. A clinician can choose safe options.',
    }, 'Muscle'));
  } else {
    showCard(cardHtml(fallbackCard(sel.name, sel.kind)));
  }
}

function setupTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        $(t.getAttribute('aria-controls')).hidden = !on;
      });
    });
  });
}

function setupLayers() {
  const box = $('layer-toggles');
  const defaults = { skin: true, skeleton: true, muscles: false, nervous: true, brain: true, cranial: false, ear: false };
  LAYERS.forEach((layer) => {
    const id = `layer-${layer.id}`;
    const label = document.createElement('label');
    label.innerHTML = `<input type="checkbox" id="${id}" ${defaults[layer.id] ? 'checked' : ''}/> ${layer.label}`;
    box.appendChild(label);
    label.querySelector('input').addEventListener('change', (e) => viewer?.setLayer(layer.id, e.target.checked));
  });
}

async function setupSearch() {
  catalog = await fetch('./data/body-catalog.json').then((r) => r.json());
  const manifest = await fetch('./data/brain-manifest.json').then((r) => r.json());
  const items = [];
  for (const node of manifest.nodes) items.push({ name: node.label, kind: 'brain', cat: node.category });
  for (const part of catalog.nervous) items.push({ name: part.name, kind: 'nervous', id: part.id });
  for (const part of catalog.muscles) items.push({ name: part.name, kind: 'muscles', id: part.id });
  const input = $('part-search');
  const list = $('part-results');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    list.innerHTML = '';
    if (q.length < 2) return;
    items.filter((it) => it.name.toLowerCase().includes(q)).slice(0, 12).forEach((it) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = it.name;
      btn.addEventListener('click', () => onPick({ kind: it.kind, name: it.name, id: it.id, system: it.kind }));
      li.appendChild(btn);
      list.appendChild(li);
    });
  });
}

function setupConditions() {
  const sel = $('condition-select');
  sel.innerHTML = '<option value="">Choose one</option>' + CONDITIONS.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const sci = $('sci-level');
  sci.innerHTML = SCI_LEVELS.map((l) => `<option value="${l.id}">${l.label}</option>`).join('');
  const apply = () => {
    const cond = CONDITIONS.find((c) => c.id === sel.value);
    $('sci-wrap').hidden = !cond?.sci;
    if (!cond) return;
    const level = SCI_LEVELS.find((l) => l.id === sci.value);
    showCard(conditionHtml(cond, cond.sci ? level?.label : ''));
    viewer?.showTeachingHighlight({
      brain: cond.brain,
      body: cond.body,
      ear: !!cond.ear,
      sciSegs: cond.sci ? level?.segs : null,
    });
    if (cond.ear) viewer?.setView('ear');
    else if (cond.body?.length) viewer?.setView('body');
    else viewer?.setView('brain');
    renderExercises(cond.exercises);
  };
  sel.addEventListener('change', apply);
  sci.addEventListener('change', apply);
}

function setupSymptoms() {
  const box = $('symptom-list');
  SYMPTOMS.forEach((sym) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = sym.question || sym.name;
    btn.addEventListener('click', () => {
      showCard(`
        <p class="card-kicker">Symptom lens</p>
        <h2>${sym.question || sym.name}</h2>
        <p>${sym.text}</p>
        <p>Lit areas are common places this symptom can come from. More than one place is possible.</p>
      `);
      viewer?.showTeachingHighlight({ brain: sym.brain, body: sym.body, ear: !!sym.ear });
      renderExercises(sym.exercises);
    });
    box.appendChild(btn);
  });
}

function renderExercises(ids) {
  const box = $('exercise-list');
  const list = ids?.length ? EXERCISES.filter((e) => ids.includes(e.id)) : EXERCISES;
  box.innerHTML = '';
  list.forEach((ex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = `<strong>${ex.name}</strong><br>${ex.text}`;
    btn.addEventListener('click', () => {
      showCard(`
        <p class="card-kicker">Exercise type</p>
        <h2>${ex.name}</h2>
        <p>${ex.text}</p>
        <h3>What path does this practice train?</h3>
        <p>${ex.chain.join(' to ')}</p>
        <p>This is general education. It is not a prescription. There are no sets or reps here.</p>
      `);
      viewer?.showTeachingHighlight({ brain: ex.brain, body: ex.body, ear: !!ex.ear });
      viewer?.setLayer('muscles', true);
      const muscleToggle = $('layer-muscles');
      if (muscleToggle) muscleToggle.checked = true;
    });
    box.appendChild(btn);
  });
}

function setupPathway() {
  const sel = $('pathway-condition');
  sel.innerHTML = '<option value="">Usual path</option>' + CONDITIONS.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  $('btn-play-path').addEventListener('click', () => {
    const cond = CONDITIONS.find((c) => c.id === sel.value);
    viewer?.playPathway(cond?.pathwayBreak || null);
    $('pathway-note').textContent = cond
      ? `${cond.name}: the red mark shows a common place this condition can disrupt the signal. Real injuries vary.`
      : 'The bead shows a signal traveling from brain to muscle.';
    viewer?.setView('body');
  });
}

function playScene(scene) {
  currentScene = scene;
  $('scene-controls').hidden = false;
  $('scene-time').max = String(scene.duration);
  setCaptions(scene.title, scene.captions.slice(0, 3));
  showCard(`
    <p class="card-kicker">Video scene</p>
    <h2>${scene.title}</h2>
    <p>${scene.captions[0]}</p>
    <p>This scene lasts about ${scene.duration} seconds. Use Play, Pause, and Step, then open Recording mode.</p>
  `);
  viewer?.startSceneClock(scene, (beat, def) => {
    const start = beat.caption || 0;
    setCaptions(def.title, def.captions.slice(start, start + 3));
    showCard(`
      <p class="card-kicker">Video scene</p>
      <h2>${def.title}</h2>
      <p>${def.captions[start]}</p>
    `);
  });
}

function setupScenes() {
  const box = $('scene-list');
  SCENES.forEach((scene) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = scene.title;
    btn.addEventListener('click', () => playScene(scene));
    box.appendChild(btn);
  });
  $('btn-play').addEventListener('click', () => viewer?.pauseSceneClock(false));
  $('btn-pause').addEventListener('click', () => viewer?.pauseSceneClock(true));
  $('btn-step').addEventListener('click', () => viewer?.stepSceneClock());
}

function enterRecording() {
  $('record-title').textContent = $('rec-title').value;
  $('record-line1').textContent = $('rec-c1').value;
  $('record-line2').textContent = $('rec-c2').value;
  $('record-line3').textContent = $('rec-c3').value;
  const frame = document.querySelector('input[name="frame"]:checked').value;
  document.querySelector('.record-safe').dataset.frame = frame;
  $('record-line2').hidden = !$('rec-c2').value;
  $('record-line3').hidden = !$('rec-c3').value;
  const bg = document.querySelector('input[name="bg"]:checked').value;
  viewer?.setBackground(bg);
  if (!$('rec-play-scene').checked || !currentScene) viewer?.setView('body');
  document.body.classList.add('recording');
  $('record-frame').hidden = false;
  $('record-setup').hidden = true;
  $('scene-controls').hidden = true;
  viewer?.setSpin($('rec-spin').checked);
  if ($('rec-play-scene').checked && currentScene) playScene(currentScene);
  viewer?.resize();
}

function exitRecording() {
  document.body.classList.remove('recording');
  $('record-frame').hidden = true;
  $('credits').hidden = true;
  $('record-setup').hidden = true;
  if (currentScene) $('scene-controls').hidden = false;
  viewer?.setBackground('studio');
  viewer?.resize();
}

function setupChrome() {
  $('btn-bigtext').addEventListener('click', () => {
    const on = document.body.classList.toggle('big-text');
    $('btn-bigtext').setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  $('btn-credits').addEventListener('click', () => {
    $('credits-body').innerHTML = CREDITS_HTML;
    $('credits').hidden = false;
  });
  $('btn-close-credits').addEventListener('click', () => { $('credits').hidden = true; });
  $('btn-record').addEventListener('click', () => { $('record-setup').hidden = false; });
  $('btn-cancel-record').addEventListener('click', () => { $('record-setup').hidden = true; });
  $('record-form').addEventListener('submit', (e) => {
    e.preventDefault();
    enterRecording();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') exitRecording();
  });
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      viewer?.setView(btn.dataset.view);
      if (btn.dataset.view === 'ear') {
        viewer?.setLayer('ear', true);
        const earToggle = $('layer-ear');
        if (earToggle) earToggle.checked = true;
      }
    });
  });
  $('btn-reset').addEventListener('click', () => {
    viewer?.stopSceneClock();
    viewer?.setView('body');
  });
  $('btn-spin').addEventListener('click', () => {
    const on = $('btn-spin').getAttribute('aria-pressed') !== 'true';
    $('btn-spin').setAttribute('aria-pressed', on ? 'true' : 'false');
    viewer?.setSpin(on);
  });
}

async function boot() {
  setupTabs();
  setupLayers();
  setupScenes();
  setupConditions();
  setupSymptoms();
  renderExercises();
  setupPathway();
  setupChrome();
  setupSearch();

  if (!webglAvailable()) {
    $('webgl-fallback').hidden = false;
    statusEl.hidden = true;
    return;
  }

  viewer = createViewer({
    canvas,
    onPick,
    onHover: (sel) => {
      if (!sel) {
        hoverEl.hidden = true;
        return;
      }
      hoverEl.hidden = false;
      hoverEl.textContent = sel.name;
    },
    onStatus: (msg) => {
      statusEl.textContent = msg;
      statusEl.hidden = !msg;
    },
  });

  try {
    await viewer.load();
  } catch (err) {
    console.error(err);
    statusEl.hidden = false;
    statusEl.textContent = 'The 3D models did not load. The lists and cards still work.';
    $('webgl-fallback').hidden = false;
  }
}

boot();
