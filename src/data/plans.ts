export interface WorkoutDay {
  id: string;
  name: string;
  exercises: { exerciseId: string; sets: number; reps: string; rest: number }[];
}

export interface TrainingPlan {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  daysPerWeek: number;
  description: string;
  days: WorkoutDay[];
  isCustom?: boolean;
}

export const trainingPlans: TrainingPlan[] = [
  // ==========================================
  // EXISTING PLANS (updated with more exercises)
  // ==========================================
  {
    id: 'fullbody',
    name: 'Ganzkörper (3 Tage)',
    level: 'beginner',
    daysPerWeek: 3,
    description: 'Perfekt für Einsteiger. Jede Einheit trainiert den gesamten Körper. Optimal für 3x/Woche.',
    days: [
      {
        id: 'fb-1', name: 'Ganzkörper A',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'bench-press', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'overhead-press', sets: 2, reps: '12-15', rest: 90 },
          { exerciseId: 'plank', sets: 3, reps: '30-60s', rest: 60 },
        ],
      },
      {
        id: 'fb-2', name: 'Ganzkörper B',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '8-10', rest: 150 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'tricep-dips', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'standing-calf-raise', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'plank', sets: 3, reps: '30-60s', rest: 60 },
        ],
      },
      {
        id: 'fb-3', name: 'Ganzkörper C',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'bench-press', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '12-15', rest: 120 },
          { exerciseId: 'overhead-press', sets: 2, reps: '12-15', rest: 90 },
          { exerciseId: 'plank', sets: 3, reps: '30-60s', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'upper-lower',
    name: 'Oberkörper/Unterkörper (4 Tage)',
    level: 'intermediate',
    daysPerWeek: 4,
    description: 'Klassischer 2er-Split. OK/UK im Wechsel — mehr Volumen pro Muskelgruppe als Ganzkörper.',
    days: [
      {
        id: 'upper-1', name: 'Oberkörper A (Schwerpunkt Brust/Rücken)',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'tricep-dips', sets: 3, reps: '10-12', rest: 90 },
        ],
      },
      {
        id: 'lower-1', name: 'Unterkörper A (Quad-Fokus)',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'leg-extension', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'plank', sets: 3, reps: '45-60s', rest: 60 },
        ],
      },
      {
        id: 'upper-2', name: 'Oberkörper B (Schwerpunkt Schultern/Arme)',
        exercises: [
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'dumbbell-shoulder-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'face-pull', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'lower-2', name: 'Unterkörper B (Posterior-Fokus)',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '5-8', rest: 180 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '12-15', rest: 120 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'plank', sets: 3, reps: '45-60s', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'push-pull-legs',
    name: 'Push/Pull/Legs (6 Tage)',
    level: 'intermediate',
    daysPerWeek: 6,
    description: 'Klassischer 3er-Split. Jede Muskelgruppe 2x/Woche. Optimal für Hypertrophie.',
    days: [
      {
        id: 'push-1', name: 'Push A (Brust/Schulter/Trizeps)',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'incline-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-18', rest: 60 },
          { exerciseId: 'tricep-dips', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'pull-1', name: 'Pull A (Rücken/Bizeps/hintere Schulter)',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '5-8', rest: 180 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-12', rest: 120 },
          { exerciseId: 'face-pull', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'legs-1', name: 'Legs A (Quad-Fokus)',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'leg-press', sets: 3, reps: '10-15', rest: 120 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'leg-extension', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'seated-calf-raise', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'push-2', name: 'Push B (Schulter-Fokus)',
        exercises: [
          { exerciseId: 'dumbbell-shoulder-press', sets: 4, reps: '8-12', rest: 90 },
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-18', rest: 60 },
          { exerciseId: 'rear-delt-fly', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'close-grip-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'overhead-tricep-extension', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'pull-2', name: 'Pull B (Rücken-Dichte)',
        exercises: [
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'dumbbell-row', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'seated-cable-row', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'face-pull', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'preacher-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'concentration-curl', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'legs-2', name: 'Legs B (Posterior-Fokus)',
        exercises: [
          { exerciseId: 'front-squat', sets: 3, reps: '8-12', rest: 150 },
          { exerciseId: 'romanian-deadlift', sets: 4, reps: '10-12', rest: 120 },
          { exerciseId: 'hip-thrust', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'crunches', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
    ],
  },

  // ==========================================
  // NEW SPLITS
  // ==========================================

  {
    id: 'anterior-posterior',
    name: 'Anterior/Posterior (4 Tage)',
    level: 'intermediate',
    daysPerWeek: 4,
    description: 'Trainiert den Körper nach Funktion: Vorderseite (Push) vs. Rückseite (Pull+Beine hinten). Effizient für 4 Tage.',
    days: [
      {
        id: 'ant-1', name: 'Anterior A (Brust/Schultern/Quads)',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'incline-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 3, reps: '12-18', rest: 60 },
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'leg-extension', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'post-1', name: 'Posterior A (Rücken/Hamstrings/Glutes)',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '5-8', rest: 180 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-12', rest: 120 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'face-pull', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'ant-2', name: 'Anterior B (Arme/Quads/Bauch)',
        exercises: [
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'dumbbell-shoulder-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 3, reps: '12-18', rest: 60 },
          { exerciseId: 'front-squat', sets: 3, reps: '8-12', rest: 150 },
          { exerciseId: 'bulgarian-split-squat', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'crunches', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'post-2', name: 'Posterior B (Rücken/Bizeps/Glutes)',
        exercises: [
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'seated-cable-row', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'hip-thrust', sets: 4, reps: '10-12', rest: 120 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'bro-split',
    name: 'Bro-Split (5 Tage)',
    level: 'intermediate',
    daysPerWeek: 5,
    description: 'Ein Muskelgruppe pro Tag. Maximales Volumen pro Einheit. Der klassische Bodybuilder-Split.',
    days: [
      {
        id: 'bro-chest', name: 'Montag: Brust',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'incline-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'chest-flyes', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'cable-flyes', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'bro-back', name: 'Dienstag: Rücken',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '5-8', rest: 180 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-12', rest: 120 },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'seated-cable-row', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'face-pull', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'bro-shoulders', name: 'Mittwoch: Schultern',
        exercises: [
          { exerciseId: 'overhead-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'dumbbell-shoulder-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-18', rest: 60 },
          { exerciseId: 'front-raise', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'rear-delt-fly', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'barbell-shrugs', sets: 4, reps: '10-12', rest: 90 },
        ],
      },
      {
        id: 'bro-legs', name: 'Donnerstag: Beine',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'leg-press', sets: 3, reps: '10-15', rest: 120 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'leg-extension', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
          { exerciseId: 'seated-calf-raise', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'bro-arms', name: 'Freitag: Arme + Bauch',
        exercises: [
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'preacher-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'close-grip-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'skull-crusher', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'hanging-leg-raise', sets: 3, reps: '10-15', rest: 60 },
          { exerciseId: 'russian-twist', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'ppl-4day',
    name: 'Push/Pull/Legs/Upper (4 Tage)',
    level: 'intermediate',
    daysPerWeek: 4,
    description: 'PPL + ein zusätzlicher Upper-Body-Tag. Ideal wenn 6 Tage zu viel sind aber PPL-Struktur gewünscht ist.',
    days: [
      {
        id: 'ppl4-push', name: 'Push (Brust/Schulter/Trizeps)',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'incline-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-18', rest: 60 },
          { exerciseId: 'tricep-dips', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'ppl4-pull', name: 'Pull (Rücken/Bizeps)',
        exercises: [
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-12', rest: 120 },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'face-pull', sets: 3, reps: '15-20', rest: 60 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'preacher-curl', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
      {
        id: 'ppl4-legs', name: 'Legs (Beine komplett)',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'leg-press', sets: 3, reps: '10-15', rest: 120 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'hip-thrust', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'ppl4-upper', name: 'Upper (Brust/Rücken kombiniert)',
        exercises: [
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'dumbbell-row', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'dumbbell-shoulder-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 3, reps: '12-18', rest: 60 },
          { exerciseId: 'seated-cable-row', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'overhead-tricep-extension', sets: 3, reps: '12-15', rest: 60 },
        ],
      },
    ],
  },
  {
    id: 'torso-limb',
    name: 'Torso/Limb (4 Tage)',
    level: 'advanced',
    daysPerWeek: 4,
    description: 'Torso (Rumpf + Schultern) und Limbs (Arme + Beine) im Wechsel. Fortgeschrittener Split mit hohem Volumen.',
    days: [
      {
        id: 'tl-torso1', name: 'Torso A (Brust/Rücken/Bauch)',
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', rest: 120 },
          { exerciseId: 'pull-up', sets: 3, reps: '8-10', rest: 120 },
          { exerciseId: 'incline-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'barbell-row', sets: 3, reps: '8-12', rest: 120 },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'ab-wheel-rollout', sets: 3, reps: '8-12', rest: 60 },
        ],
      },
      {
        id: 'tl-limbs1', name: 'Limbs A (Arme/Beine)',
        exercises: [
          { exerciseId: 'barbell-squat', sets: 4, reps: '8-10', rest: 150 },
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', rest: 60 },
          { exerciseId: 'close-grip-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'romanian-deadlift', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'standing-calf-raise', sets: 4, reps: '15-20', rest: 60 },
        ],
      },
      {
        id: 'tl-torso2', name: 'Torso B (Rücken/Brust/Bauch)',
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '5-8', rest: 180 },
          { exerciseId: 'dumbbell-bench-press', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', rest: 90 },
          { exerciseId: 'lateral-raise', sets: 4, reps: '12-18', rest: 60 },
          { exerciseId: 'seated-cable-row', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'hanging-leg-raise', sets: 3, reps: '10-15', rest: 60 },
        ],
      },
      {
        id: 'tl-limbs2', name: 'Limbs B (Beine/Arme)',
        exercises: [
          { exerciseId: 'front-squat', sets: 3, reps: '8-12', rest: 150 },
          { exerciseId: 'leg-press', sets: 3, reps: '10-15', rest: 120 },
          { exerciseId: 'hip-thrust', sets: 3, reps: '10-12', rest: 120 },
          { exerciseId: 'incline-curl', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'overhead-tricep-extension', sets: 3, reps: '12-15', rest: 60 },
          { exerciseId: 'lying-leg-curl', sets: 3, reps: '12-15', rest: 90 },
          { exerciseId: 'seated-calf-raise', sets: 3, reps: '15-20', rest: 60 },
        ],
      },
    ],
  },
];

// Helper to generate unique IDs for custom plans
export const generateId = () => `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Default empty custom plan template
export const emptyCustomPlan = (name: string): TrainingPlan => ({
  id: generateId(),
  name,
  level: 'intermediate',
  daysPerWeek: 1,
  description: 'Dein eigener Trainingsplan.',
  days: [{ id: generateId(), name: 'Tag 1', exercises: [] }],
  isCustom: true,
});
