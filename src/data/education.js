export const DISCLAIMER =
  'Educational information only. This is not medical advice, diagnosis, or treatment. Talk with your doctor.';

export const LAYERS = [
  { id: 'skin', label: 'Skin (see-through)' },
  { id: 'skeleton', label: 'Bones' },
  { id: 'muscles', label: 'Muscles' },
  { id: 'nervous', label: 'Spinal cord and nerves' },
  { id: 'brain', label: 'Brain' },
  { id: 'cranial', label: 'Cranial nerves' },
  { id: 'ear', label: 'Inner ear model' },
];

export const BRAIN_GROUPS = {
  frontal: {
    title: 'Frontal lobe',
    labels: ['Superior frontal gyrus', 'Middle frontal gyrus', 'Inferior frontal sulcus', 'Orbital gyri', 'Orbital gyri (Frontomarginal gyrus and sulcus)', 'Orbital part of inferior frontal gyrus', 'Opercular part of inferior frontal gyrus', 'Triangular part of inferior frontal gyrus', 'Straight gyrus (Gyrus rectus)', 'Transverse frontopolar gyrus and sulcus', 'Precentral gyrus', 'Paracentral gyrus and sulcus'],
  },
  parietal: {
    title: 'Parietal lobe',
    labels: ['Postcentral gyrus', 'Superior parietal lobule', 'Supramarginal gyrus', 'Angular gyrus', 'Precuneus', 'Intraparietal sulcus'],
  },
  rightParietal: {
    title: 'Right parietal lobe',
    labels: ['Postcentral gyrus', 'Superior parietal lobule', 'Supramarginal gyrus', 'Angular gyrus', 'Precuneus'],
    side: 'right',
  },
  temporal: {
    title: 'Temporal lobe',
    labels: ['Superior temporal gyrus (Lateral part)', 'Middle temporal gyrus', 'Inferior temporal gyrus', 'Temporal pole', 'Hippocampus', 'Medial occipitotemporal gyrus (Parahippocampal)', 'Transverse temporal gyri'],
  },
  occipital: {
    title: 'Occipital lobe',
    labels: ['Cuneus', 'Lingual gyrus', 'Superior occipital gyri', 'Lateral occipital gyrus (Middle occipital gyrus)', 'Occipital pole', 'Inferior occipital gyrus and sulcus'],
  },
  motor: { title: 'Motor strip', labels: ['Precentral gyrus'] },
  sensory: { title: 'Sensory strip', labels: ['Postcentral gyrus'] },
  cerebellum: { title: 'Cerebellum', cats: ['cerebellum'] },
  brainstem: { title: 'Brainstem', cats: ['brainstem'] },
  midbrain: { title: 'Midbrain', labels: ['Midbrain', 'Superior colliculus', 'Inferior colliculus'] },
  basal: { title: 'Basal ganglia', labels: ['Caudate nucleus', 'Putamen', 'Globus pallidus external', 'Globus pallidus internal', 'Substantia nigra', 'Subthalamic nucleus', 'Nucleus accumbens'] },
  nigra: { title: 'Substantia nigra', labels: ['Substantia nigra'] },
  thalamus: { title: 'Thalamus', labels: ['Anterior nuclei of thalamus', 'Mediodorsal nucleus', 'Ventral anterior nucleus', 'Ventral laterodorsal nucleus', 'Ventral lateroventral nucleus', 'Pulvinar', 'Intralaminar and lateral posterior nuclei'] },
  ventricles: { title: 'Ventricles', cats: ['ventricles'] },
  cranial: { title: 'Cranial nerves', cats: ['cranial_nerves'] },
  vestibularNerve: { title: 'Vestibular nerve', labels: ['Vestibular nerve'] },
};

const card = (title, does, notice, help) => ({ title, does, notice, help });

export const GROUP_CARDS = {
  frontal: card('What does the frontal lobe do?', 'This front part of the brain helps with planning, attention, and starting movement.', 'If it is affected, a person may move less, get stuck starting a task, or find planning harder.', 'Practice can break a task into small steps. Exercise and practice can help with starting and sequencing movement.'),
  parietal: card('What does the parietal lobe do?', 'This part helps the brain know where the body is and how it is moving.', 'If it is affected, balance, reaching, or knowing left from right may change.', 'Balance and reaching practice can help the brain use the signals it still gets.'),
  temporal: card('What does the temporal lobe do?', 'This side part of the brain helps with memory, hearing, and understanding words.', 'If it is affected, memory or understanding speech may change.', 'Clear cues, a quiet room, and practiced routines can make daily tasks easier.'),
  occipital: card('What does the occipital lobe do?', 'This back part of the brain helps make sense of what the eyes see.', 'If it is affected, vision or finding objects may change.', 'Exercise and practice can help a person move more safely when vision is less clear.'),
  motor: card('What does the motor strip do?', 'This strip sends the go signal for skilled movement.', 'If it is affected, an arm, a leg, or the face may feel weak or hard to control.', 'Repeated practice of real tasks, like standing up or stepping, can help the brain relearn movement.'),
  sensory: card('What does the sensory strip do?', 'This strip helps the brain feel touch, position, and some pain.', 'If it is affected, a person may feel numb, tingly, or less sure of where a limb is.', 'Practice looking, touching, and moving can help the brain use other clues.'),
  cerebellum: card('What does the cerebellum do?', 'This part at the back helps smooth movement, timing, and balance.', 'If it is affected, walking may look unsteady, and hands may shake when reaching.', 'Balance practice, slower controlled moves, and a safe space can help.'),
  brainstem: card('What does the brainstem do?', 'This stalk joins the brain to the spinal cord. It helps with alertness, swallowing, eye motion, and basic life functions.', 'If it is affected, balance, voice, swallowing, or eye motion may change.', 'A care team guides safety. Exercise and practice may help with balance, posture, and daily movement.'),
  basal: card('What do the basal ganglia do?', 'These deep brain centers help start movement and keep it the right size.', 'If they are affected, movement may be slow, small, stiff, or hard to stop.', 'Big, clear movements and practiced stepping can help many people move with more ease.'),
  nigra: card('What is the substantia nigra?', 'This small dark area helps make dopamine, a chemical that supports smooth movement.', 'In Parkinson’s Disease, cells here do not work as well. Movement may get slower or smaller.', 'Exercise that uses big steps, big arm swing, and loud voice practice is often taught. Exercise can improve symptoms and function. It does not replace medicine.'),
  thalamus: card('What does the thalamus do?', 'This deep center is a relay. It helps send sense and movement signals to the rest of the brain.', 'If it is affected, feeling, alertness, or movement control may change.', 'Exercise and practice can help a person use remaining sense and work on daily movement.'),
  ventricles: card('What are the ventricles?', 'These are fluid spaces inside the brain. The fluid cushions the brain and spinal cord.', 'If fluid cannot drain well, pressure may rise. That needs a doctor’s care.', 'Exercise does not change fluid pressure. After a doctor’s care, practice may help with strength, balance, and daily tasks.'),
  cranial: card('What do cranial nerves do?', 'These nerves leave the brain and brainstem. They help with smell, sight, face motion, hearing, balance, voice, and swallowing.', 'If one is affected, the related sense or muscle may not work as well.', 'Exercise and practice may help with balance, face movement, or safe daily tasks, based on the nerve involved.'),
  vestibularNerve: card('What does the vestibular nerve do?', 'This part of the hearing and balance nerve carries balance signals from the inner ear to the brain.', 'If it is affected, a person may feel dizzy, off balance, or unsteady when turning the head.', 'Balance and gaze practice can help the brain use other balance clues. A clinician should guide this.'),
};

export function fallbackCard(name, system) {
  const sys = system || 'body';
  return card(
    `What is the ${name}?`,
    `${name} is a real part of the ${sys}. It works with nearby parts to help the body sense or move.`,
    'If this part is affected, a person may notice a change in feeling, strength, balance, or control. The change depends on the person.',
    'A clinician can watch how you move and suggest practice that fits your goals. This page cannot choose care for you.'
  );
}

export const CONDITIONS = [
  {
    id: 'parkinsons',
    name: "Parkinson's Disease",
    question: "What is happening in Parkinson's Disease?",
    happening: "Parkinson's Disease is a brain condition. Cells in the substantia nigra make less dopamine. Movement can become slower and smaller.",
    signs: ['Slower movement', 'Smaller steps or handwriting', 'Stiffness', 'Tremor in some people', 'Soft voice', 'Balance changes over time'],
    help: ['Medicine from a doctor', 'Big movement practice', 'A cue to start a step', 'Voice and handwriting practice', 'Balance and turning practice', 'Exercise can improve symptoms and function'],
    questions: ['What signs should we watch for?', 'Which exercises fit me right now?', 'When should I see a speech clinician or a movement clinician?'],
    exercises: ['big-step', 'turn', 'voice', 'handwriting'],
    brain: ['nigra', 'basal', 'motor'],
    body: [],
    pathwayBreak: 'basal',
  },
  {
    id: 'atypical',
    name: 'Atypical parkinsonism (PSP, MSA, CBD, Lewy body)',
    question: 'What is atypical parkinsonism?',
    happening: 'These conditions can look like Parkinson’s Disease, but other brain areas are often involved too. Balance, eye motion, blood pressure, or thinking may change earlier. There is no claim here that exercise changes the disease itself.',
    signs: ['Falls, sometimes early', 'Stiffness and slow movement', 'Eye motion changes in some types', 'Dizziness on standing in some types', 'Changes in thinking in some types'],
    help: ['A doctor to sort out the type', 'Fall safety planning', 'Practice for transfers and walking', 'Help with daily tasks'],
    questions: ['Which type is suspected, and what does that mean for daily life?', 'What fall risks should we plan for?', 'Who else should be on the care team?'],
    exercises: ['sit-stand', 'balance-reach', 'big-step'],
    brain: ['basal', 'brainstem', 'cerebellum', 'frontal'],
    body: [],
    pathwayBreak: 'brainstem',
  },
  {
    id: 'stroke',
    name: 'Stroke',
    question: 'What happens in a stroke?',
    happening: 'A stroke happens when blood flow to part of the brain is blocked or a vessel bleeds. Brain cells in that area may not work well. Later gains are possible. Results vary from person to person.',
    signs: ['Weakness on one side', 'Numbness', 'Trouble speaking or understanding', 'Vision change', 'Loss of balance'],
    help: ['Emergency care at the first sign', 'Rehab after the person is stable', 'Practice of real daily tasks', 'Safety with walking and transfers'],
    questions: ['Which part of the brain was affected?', 'What rehab is planned?', 'What signs mean we should call for help again?'],
    exercises: ['sit-stand', 'balance-reach', 'big-step'],
    brain: ['motor', 'sensory', 'frontal', 'parietal'],
    body: [],
    pathwayBreak: 'motor',
  },
  {
    id: 'ms',
    name: 'Multiple sclerosis',
    question: 'What is multiple sclerosis?',
    happening: 'In multiple sclerosis, the coating around nerves in the brain and spinal cord can be damaged. Signals may slow down or skip.',
    signs: ['Fatigue', 'Numbness or tingling', 'Weakness', 'Balance trouble', 'Vision changes', 'Stiffness'],
    help: ['A doctor for disease care', 'Energy planning', 'Balance and strength practice', 'Cooling and rest as advised'],
    questions: ['What symptoms are common for me?', 'How can I plan activity and rest?', 'When should I call the clinic?'],
    exercises: ['balance-reach', 'sit-stand', 'big-step'],
    brain: ['motor', 'sensory', 'cerebellum', 'brainstem'],
    body: ['cord-all', 'nerves-legs'],
    pathwayBreak: 'cord',
  },
  {
    id: 'tbi',
    name: 'TBI and concussion',
    question: 'What happens after a concussion or brain injury?',
    happening: 'A brain injury can happen after a blow, fall, or blast. The brain may not send or use signals as well for a while. Some people have longer changes.',
    signs: ['Headache', 'Dizziness', 'Foggy thinking', 'Light or noise sensitivity', 'Balance trouble', 'Mood or sleep change'],
    help: ['A clinician to check the injury', 'Rest first, then a slow return to activity', 'Balance and vision related practice when cleared', 'A quiet plan for school or work'],
    questions: ['When is it safe to return to activity?', 'Which symptoms need urgent care?', 'Who can guide balance and vision practice?'],
    exercises: ['balance-reach', 'gaze'],
    brain: ['frontal', 'temporal', 'cerebellum', 'vestibularNerve'],
    body: [],
    pathwayBreak: 'brain',
  },
  {
    id: 'sci',
    name: 'Spinal cord injury',
    question: 'What changes after a spinal cord injury?',
    happening: 'A spinal cord injury can block or weaken signals that travel up and down the cord. The level of the injury changes which muscles and feelings are affected.',
    signs: ['Weakness or paralysis below the injury', 'Numbness', 'Muscle spasms', 'Bladder or bowel changes', 'Blood pressure changes in some injuries'],
    help: ['Emergency and specialty medical care', 'Skin checks and pressure relief', 'Practice for sitting, transfers, and equipment', 'A team plan for home and community'],
    questions: ['What is the level and completeness of the injury?', 'What movements are expected to return?', 'What equipment and skin care do we need?'],
    exercises: ['sit-stand', 'balance-reach'],
    brain: [],
    body: ['cord-level'],
    pathwayBreak: 'cord',
    sci: true,
  },
  {
    id: 'als',
    name: 'ALS',
    question: 'What is ALS?',
    happening: 'ALS affects nerve cells that control muscles. Muscles may get weaker over time. Feeling is often spared.',
    signs: ['Weakness that spreads', 'Muscle twitches', 'Trips or drops', 'Speech or swallowing change', 'Tired muscles'],
    help: ['A specialty clinic', 'Energy saving', 'Safe mobility and equipment', 'Speech and swallow care when needed'],
    questions: ['What changes should we plan for next?', 'Which exercises are safe now?', 'Who helps with speech, swallow, and breathing?'],
    exercises: ['sit-stand', 'balance-reach'],
    brain: ['motor', 'brainstem'],
    body: ['cord-all', 'nerves-arms', 'nerves-legs', 'muscles-all'],
    pathwayBreak: 'nerve',
  },
  {
    id: 'neuropathy',
    name: 'Peripheral neuropathy',
    question: 'Why do my feet feel numb?',
    happening: 'Peripheral neuropathy means nerves outside the brain and spinal cord are not working well. Feet and hands are often affected first.',
    signs: ['Numbness or tingling', 'Burning pain', 'Less balance, especially in the dark', 'Weak feet in some people'],
    help: ['A doctor to look for the cause', 'Foot checks', 'Balance practice', 'Safe shoes'],
    questions: ['What is causing the nerve change?', 'How should I check my feet?', 'Which balance work is safe?'],
    exercises: ['balance-reach', 'big-step'],
    brain: [],
    body: ['nerves-legs', 'nerves-arms'],
    pathwayBreak: 'nerve',
  },
  {
    id: 'gbs',
    name: 'Guillain-Barre',
    question: 'What is Guillain-Barre?',
    happening: 'Guillain-Barre is a condition where the immune system attacks peripheral nerves. Weakness can come on over days. Many people need hospital care.',
    signs: ['Weakness that can rise from the legs', 'Tingling', 'Trouble walking', 'Breathing or swallow trouble in severe cases'],
    help: ['Urgent medical care', 'Hospital care as directed', 'Practice as strength returns', 'Skin, joint, and fatigue care'],
    questions: ['What warning signs need emergency care?', 'When can practice start?', 'What recovery pace is typical for this person?'],
    exercises: ['sit-stand', 'balance-reach'],
    brain: [],
    body: ['nerves-legs', 'nerves-arms', 'muscles-all'],
    pathwayBreak: 'nerve',
  },
  {
    id: 'ataxia',
    name: 'Cerebellar ataxia',
    question: 'Why is walking so unsteady?',
    happening: 'Ataxia means movement is less coordinated. When the cerebellum is involved, steps may be wide and hands may overshoot a target.',
    signs: ['Unsteady walking', 'Wide based steps', 'Clumsy reaching', 'Slurred speech in some people', 'Eye motion changes'],
    help: ['A doctor to look for the cause', 'Balance practice in a safe space', 'Aids such as a walker if advised', 'Fall planning'],
    questions: ['What is causing the ataxia?', 'Which balance tasks are safe at home?', 'When is a walking aid useful?'],
    exercises: ['balance-reach', 'big-step', 'turn'],
    brain: ['cerebellum'],
    body: [],
    pathwayBreak: 'cerebellum',
  },
  {
    id: 'vestibular',
    name: 'Vestibular disorders (BPPV, vestibular hypofunction)',
    question: 'Why do I feel dizzy when I turn my head?',
    happening: 'The inner ear helps the brain know head motion. In BPPV, tiny crystals can move into a canal and cause brief spinning. In vestibular hypofunction, one or both balance nerves send weaker signals.',
    signs: ['Spinning with position change in BPPV', 'Dizziness', 'Unsteady walking', 'Blurry vision when the head turns', 'Nausea'],
    help: ['A clinician to test the type', 'Canalith repositioning for BPPV when appropriate', 'Gaze and balance practice for hypofunction', 'Fall safety'],
    questions: ['Is this BPPV or a weak balance nerve?', 'Which head positions should we avoid at first?', 'When should dizziness be treated as an emergency?'],
    exercises: ['gaze', 'balance-reach', 'turn'],
    brain: ['vestibularNerve', 'brainstem', 'cerebellum'],
    body: [],
    ear: true,
    pathwayBreak: 'ear',
  },
  {
    id: 'huntingtons',
    name: "Huntington's disease",
    question: "What is Huntington's disease?",
    happening: "Huntington's disease is an inherited brain condition. It can change movement, thinking, and mood. Extra dance-like movements may appear.",
    signs: ['Restless or dance-like movement', 'Balance trouble', 'Falls', 'Changes in thinking or mood', 'Swallow changes later'],
    help: ['A specialty team', 'Safe walking practice', 'Home setup to reduce falls', 'Support for thinking and mood'],
    questions: ['What changes should the family watch for?', 'How can we make walking safer?', 'Who supports mood and thinking?'],
    exercises: ['balance-reach', 'big-step', 'sit-stand'],
    brain: ['basal', 'frontal'],
    body: [],
    pathwayBreak: 'basal',
  },
  {
    id: 'dementia',
    name: "Dementia and Alzheimer's",
    question: "What is dementia?",
    happening: "Dementia is a decline in thinking that affects daily life. Alzheimer's is one common cause. Memory, planning, and finding words may change.",
    signs: ['Forgetting recent events', 'Getting lost in familiar places', 'Trouble planning tasks', 'Mood or sleep change', 'Later, walking and balance change'],
    help: ['A doctor for diagnosis and care', 'Simple routines', 'Safe walking and fall planning', 'Support for the care partner'],
    questions: ['What kind of dementia is suspected?', 'How can we keep walking safe?', 'What support is available for the family?'],
    exercises: ['big-step', 'sit-stand', 'balance-reach'],
    brain: ['temporal', 'frontal', 'parietal'],
    body: [],
    pathwayBreak: 'brain',
  },
  {
    id: 'cp',
    name: 'Adult cerebral palsy',
    question: 'What can change for adults with cerebral palsy?',
    happening: 'Cerebral palsy starts from a brain injury or change early in life. Adults may still have stiffness, weakness, or balance trouble. Pain and fatigue can show up later.',
    signs: ['Stiff muscles', 'Uneven walking', 'Balance trouble', 'Fatigue', 'Joint pain'],
    help: ['A clinician who knows adult cerebral palsy', 'Stretch and strength as advised', 'Mobility practice', 'Pain and energy planning'],
    questions: ['Which muscles are most stiff or weak?', 'What activity is safe for my joints?', 'How can I manage fatigue?'],
    exercises: ['sit-stand', 'balance-reach', 'big-step'],
    brain: ['motor', 'basal', 'cerebellum'],
    body: ['muscles-legs', 'muscles-arms'],
    pathwayBreak: 'motor',
  },
  {
    id: 'fnd',
    name: 'Functional neurological disorder',
    question: 'What is functional neurological disorder?',
    happening: 'In functional neurological disorder, the brain has trouble sending or controlling signals, even when scans may look normal. Symptoms are real. They are not made up.',
    signs: ['Weakness or odd movement', 'Tremor or jerks', 'Numbness', 'Dizziness', 'Seizure-like events in some people'],
    help: ['A clear diagnosis from a doctor', 'Education that symptoms are real', 'Retraining movement with a clinician who knows this condition', 'A calm, consistent plan'],
    questions: ['How was this diagnosis made?', 'What practice approach fits this condition?', 'What should family members say and not say?'],
    exercises: ['sit-stand', 'balance-reach', 'big-step'],
    brain: ['motor', 'sensory', 'frontal'],
    body: [],
    pathwayBreak: 'brain',
  },
  {
    id: 'et',
    name: 'Essential tremor',
    question: 'Why do my hands shake when I hold a cup?',
    happening: 'Essential tremor is a movement condition. A shake often shows up when a person holds a posture or uses the hands, such as holding a cup.',
    signs: ['Hand tremor with action', 'Head or voice tremor in some people', 'Shaky handwriting', 'Trouble with fine tasks'],
    help: ['A doctor to confirm the type of tremor', 'Weighted utensils if advised', 'Practice of daily tasks', 'Medicine in some cases'],
    questions: ['Is this essential tremor or another tremor?', 'What daily tools can help?', 'When is medicine considered?'],
    exercises: ['handwriting', 'balance-reach'],
    brain: ['cerebellum', 'thalamus', 'motor'],
    body: ['nerves-arms'],
    pathwayBreak: 'cerebellum',
  },
  {
    id: 'nph',
    name: 'Normal pressure hydrocephalus',
    question: 'What is normal pressure hydrocephalus?',
    happening: 'Normal pressure hydrocephalus, or NPH, is a build-up of fluid in the brain ventricles. Walking, bladder control, and thinking can change. A doctor must sort this out. This page cannot diagnose it.',
    signs: ['Wide or magnetic looking steps', 'Trouble starting a step', 'Bladder urgency', 'Slower thinking'],
    help: ['A doctor to check the cause', 'Fall safety', 'Practice for walking and transfers if advised', 'Follow-up after any procedure a doctor recommends'],
    questions: ['Could fluid pressure be part of this?', 'What tests are needed?', 'What walking changes should we watch?'],
    exercises: ['big-step', 'sit-stand', 'balance-reach'],
    brain: ['ventricles', 'frontal', 'motor'],
    body: [],
    pathwayBreak: 'brain',
  },
  {
    id: 'oh',
    name: 'Orthostatic hypotension',
    question: 'Why do I feel faint when I stand up?',
    happening: 'Orthostatic hypotension means blood pressure drops when a person stands. Blood can pool in the legs. The brain may get less blood for a moment. Autonomic nerves help control this. Some neuro conditions affect those nerves.',
    signs: ['Lightheaded on standing', 'Blurry vision', 'Weak legs', 'A fall or near fall', 'Worse in heat or after a meal in some people'],
    help: ['A doctor to check blood pressure lying and standing', 'Slow position changes', 'Fluids and salt only if a doctor advises', 'Compression garments if advised', 'Fall safety'],
    questions: ['Should we check blood pressure lying and standing?', 'Which medicines can affect this?', 'What should a care partner do if I feel faint?'],
    exercises: ['sit-stand'],
    brain: ['brainstem'],
    body: ['nerves-legs'],
    pathwayBreak: 'brainstem',
  },
];

export const SYMPTOMS = [
  { id: 'freezing', name: 'Freezing', question: 'Why do my feet freeze?', text: 'Freezing means the feet suddenly feel stuck, often at a doorway or turn. It is common in Parkinson’s Disease. Cues and a weight shift can help some people start again.', brain: ['basal', 'motor', 'frontal'], body: ['muscles-legs'], exercises: ['big-step', 'turn'] },
  { id: 'balance', name: 'Balance and falls', question: 'Why do I lose my balance?', text: 'Balance uses the inner ear, eyes, feet, spinal cord, cerebellum, and brain together. A fall risk can come from any part of that team.', brain: ['cerebellum', 'vestibularNerve', 'motor', 'sensory'], body: ['nerves-legs', 'muscles-legs'], exercises: ['balance-reach', 'sit-stand'] },
  { id: 'tremor', name: 'Tremor', question: 'Why do I shake?', text: 'A tremor is a rhythmic shake. It can come from deep brain centers, the cerebellum, or other causes. The type of shake matters.', brain: ['nigra', 'basal', 'cerebellum', 'thalamus'], body: ['nerves-arms'], exercises: ['handwriting'] },
  { id: 'weakness', name: 'Weakness', question: 'Why do I feel weak?', text: 'Weakness can start in the brain, spinal cord, nerve, or muscle. The pattern of weakness helps the care team know where to look.', brain: ['motor', 'brainstem'], body: ['cord-all', 'nerves-arms', 'nerves-legs', 'muscles-all'], exercises: ['sit-stand'] },
  { id: 'numbness', name: 'Numbness', question: 'Why do I feel numb?', text: 'Numbness means feeling is reduced. It can come from a sensory path in the brain, spinal cord, or a peripheral nerve.', brain: ['sensory', 'thalamus', 'parietal'], body: ['cord-all', 'nerves-arms', 'nerves-legs'], exercises: ['balance-reach'] },
  { id: 'dizziness', name: 'Dizziness', question: 'Why do I feel dizzy?', text: 'Dizziness can come from the inner ear, the balance nerve, the brainstem, blood pressure, or other causes. Sudden severe dizziness needs urgent care.', brain: ['vestibularNerve', 'brainstem', 'cerebellum'], body: [], ear: true, exercises: ['gaze', 'balance-reach'] },
  { id: 'voice', name: 'Soft voice', question: 'Why is my voice so soft?', text: 'A soft voice can happen when breath and voice muscles move less, as in Parkinson’s Disease. Loudness practice is often taught by a speech clinician.', brain: ['basal', 'brainstem', 'motor'], body: [], exercises: ['voice'] },
  { id: 'handwriting', name: 'Small handwriting', question: 'Why is my handwriting getting small?', text: 'Small handwriting can happen when movements become small, as in Parkinson’s Disease. Big writing practice is one teaching tool.', brain: ['basal', 'motor'], body: ['muscles-arms', 'nerves-arms'], exercises: ['handwriting'] },
  { id: 'fatigue', name: 'Fatigue', question: 'Why am I so tired?', text: 'Fatigue is a deep tiredness that rest may not fully fix. It is common in MS and other neuro conditions. Pacing can help.', brain: ['frontal', 'brainstem'], body: ['muscles-all'], exercises: ['sit-stand'] },
  { id: 'spasticity', name: 'Spasticity', question: 'Why do my muscles catch or pull?', text: 'Spasticity is tightness that shows up more when a limb moves fast. Muscles may catch or pull. It can follow stroke, MS, brain injury, or spinal cord injury.', brain: ['motor', 'brainstem'], body: ['cord-all', 'muscles-legs', 'muscles-arms'], exercises: ['sit-stand', 'balance-reach'] },
  { id: 'oh', name: 'Faint on standing', question: 'Why do I feel faint when I stand?', text: 'Blood pressure can drop on standing. Blood may pool in the legs. Autonomic nerves help tighten vessels. A doctor should check this.', brain: ['brainstem'], body: ['nerves-legs'], exercises: ['sit-stand'] },
];

export const EXERCISES = [
  { id: 'big-step', name: 'Big stepping', text: 'Practice taking a bigger step than usual, with a tall posture. Count or use a floor mark if a cue helps.', chain: ['Motor strip', 'Spinal cord', 'Leg nerves', 'Hip and thigh muscles'], brain: ['motor', 'basal'], body: ['cord-all', 'nerves-legs', 'muscles-legs'] },
  { id: 'turn', name: 'Turning practice', text: 'Practice turning in a wide arc, with several steps, instead of twisting on one foot.', chain: ['Basal ganglia and motor strip', 'Spinal cord', 'Leg nerves', 'Hip muscles'], brain: ['basal', 'motor', 'cerebellum'], body: ['nerves-legs', 'muscles-legs'] },
  { id: 'balance-reach', name: 'Balance reach', text: 'Stand with a safe support nearby. Reach a short way and return. Keep the task easy enough to stay steady.', chain: ['Cerebellum and sensory strip', 'Spinal cord', 'Leg nerves', 'Ankle and hip muscles'], brain: ['cerebellum', 'sensory', 'vestibularNerve'], body: ['nerves-legs', 'muscles-legs'] },
  { id: 'voice', name: 'Voice loudness practice', text: 'Say a short phrase a bit louder than usual, as if talking across a room. A speech clinician often leads this work.', chain: ['Brainstem and motor areas', 'Cranial nerves for voice', 'Voice muscles'], brain: ['brainstem', 'basal', 'cranial'], body: [] },
  { id: 'handwriting', name: 'Big handwriting', text: 'Write a short word using letters larger than usual. Pause and reset the hand between words.', chain: ['Motor strip and basal ganglia', 'Spinal cord', 'Arm nerves', 'Hand and arm muscles'], brain: ['motor', 'basal'], body: ['nerves-arms', 'muscles-arms'] },
  { id: 'sit-stand', name: 'Sit to stand', text: 'Scoot forward, lean the chest over the knees, and stand up. Use the arms of the chair if needed.', chain: ['Motor strip', 'Spinal cord', 'Leg nerves', 'Thigh and hip muscles'], brain: ['motor'], body: ['cord-all', 'nerves-legs', 'muscles-legs'] },
  { id: 'gaze', name: 'Gaze and head turn practice', text: 'Keep the eyes on a target while the head turns a little. Stop if dizziness is strong. A clinician should guide vestibular practice.', chain: ['Inner ear and vestibular nerve', 'Brainstem', 'Eye and neck control'], brain: ['vestibularNerve', 'brainstem', 'cerebellum'], body: [], ear: true },
];

export const SCI_LEVELS = [
  { id: 'C4', label: 'Neck, C4', segs: ['C1', 'C2', 'C3', 'C4'] },
  { id: 'C6', label: 'Neck, C6', segs: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'] },
  { id: 'C8', label: 'Neck, C8', segs: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8'] },
  { id: 'T6', label: 'Mid back, T6', segs: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'] },
  { id: 'T12', label: 'Low back, T12', segs: ['T10', 'T11', 'T12'] },
  { id: 'L3', label: 'Low back, L3', segs: ['L1', 'L2', 'L3'] },
  { id: 'S2', label: 'Sacrum, S2', segs: ['S1', 'S2'] },
];

export const CREDITS_HTML = `
<p>This site is for teaching. Models show typical anatomy. They are not a scan of your body. Anatomy comes from atlas models. No AI generated anatomy is used.</p>
<h3>Brain model</h3>
<p>Brain meshes and labels come from the Brain Project by Itay Inbar, <a href="https://github.com/itayinbarr/brainproject">github.com/itayinbarr/brainproject</a>. The 3D brain asset and its metadata are licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. They are derived from Z-Anatomy and BodyParts3D. Some deep nuclei were registered from open imaging atlases and are approximate.</p>
<p>Credit: Z-Anatomy, CC BY-SA 4.0, built on BodyParts3D, copyright The Database Center for Life Science. Imaging sources named by the Brain Project include CIT168 (CC BY 4.0), the thalamic atlas of Najdenovska et al. (CC BY-SA 4.0), and related open atlases.</p>
<p>Changes here: the brain file is shown in a new teaching viewer, grouped for education, and placed with a separate body model. The adapted brain model remains CC BY-SA 4.0.</p>
<h3>Body, spinal cord, nerves, and muscles</h3>
<p>Body layers come from Human Autonomy and Nirmitee, <a href="https://github.com/Nirmitee-tech/human-autonomy">github.com/Nirmitee-tech/human-autonomy</a>. Code is MIT. Anatomy data keep their own licenses.</p>
<p>BodyParts3D, copyright The Database Center for Life Science, licensed under CC Attribution 4.0 International. Spinal cord segments are from the HuBMAP Human Reference Atlas, Spinal Cord v1.1, Kristen Browne and Heidi Schlehlein, CC BY 4.0. Most peripheral nerves in this body model were drawn for Human Autonomy (Nirmitee, CC BY 4.0). They show a typical course. They are not a scan.</p>
<p>Changes here: layers are shown in a new viewer, colored for teaching, and picked by part. Files were not relicensed.</p>
<h3>Inner ear</h3>
<p>The inner ear model is adapted from OpenEar, Sieber et al., Scientific Data 2019, Zenodo doi 10.5281/zenodo.1473724, CC BY 4.0. The web GLB used here was prepared by the 3D Neurosurgical Atlas project from the OpenEar ALPHA specimen. Semicircular canals are grouped with the vestibule in that file.</p>
<p>The University of Dundee inner ear model is CC BY-NC-SA and was not used. Z-Anatomy inner ear parts that depend on that non-commercial model were not used. The Z-Anatomy kidney model is CC BY-NC and was not used.</p>
<h3>Sources reviewed</h3>
<p>Z-Anatomy is CC BY-SA 4.0. The Brain Project brain already carries the Z-Anatomy brain credit. Optional muscle databases were not required for this release.</p>
<h3>Font</h3>
<p>Atkinson Hyperlegible, Braille Institute, SIL Open Font License.</p>
<h3>This site</h3>
<p>Teaching text and viewer code for Neuro Nation. No analytics. No account. No data collection.</p>
<p>${DISCLAIMER}</p>
`;
