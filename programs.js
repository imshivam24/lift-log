// Built-in programs (original designs for Lift log).
window.PROGRAMS = [
 {
  "key": "Hypertrophy PPL",
  "title": "Hypertrophy PPL",
  "tag": "Muscle building · 6 days/week",
  "blurb": "A 13-week push/pull/legs plan in four phases: a 6-week base, 4 weeks of low-volume max effort, 2 weeks of high-volume pump work, then a deload. Every muscle is trained twice a week, with stretch-focused exercises and a target effort (RPE) and rest time on every set.",
  "phases": [
   "1 Base · weeks 1-6",
   "2 Max effort · weeks 7-10",
   "3 High volume · weeks 11-12",
   "4 Deload · week 13"
  ],
  "routines": [
   {
    "name": "Push 1 · Chest",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "barbell-bench-press",
      "warm": 3,
      "sets": 1,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8",
      "rest": 240,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Heavy top set. Pause each rep briefly on the chest."
     },
     {
      "slug": "barbell-bench-press",
      "warm": 0,
      "sets": 2,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 180,
      "note": "Back-off sets: about 15% lighter than the top set."
     },
     {
      "slug": "dumbbell-incline-bench-press",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "8-9",
      "rest": 150,
      "note": "Let the dumbbells sink deep at the bottom."
     },
     {
      "slug": "machine-pec-fly",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 75,
      "note": "Last set: add 4-6 partial reps in the stretched half of the movement."
     },
     {
      "slug": "selectorized-overhead-press-machine",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "8-9",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "leaning-cable-lateral-raise",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 60,
      "note": "Per side. Last set: rest 5 breaths, then mini-sets of 3-4 until you stall."
     },
     {
      "slug": "cable-rope-overhead-tricep-extension",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9-10",
      "rest": 75,
      "note": "Full stretch behind the head."
     }
    ]
   },
   {
    "name": "Pull 1 · Lats",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "weighted-pull-ups",
      "warm": 2,
      "sets": 3,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 180,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Bodyweight if you can't get 6. Dead hang at the bottom."
     },
     {
      "slug": "machine-seated-cable-row",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "8-9",
      "rest": 150,
      "note": "Let the shoulders reach forward at the start of each rep."
     },
     {
      "slug": "single-arm-lat-pulldown",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 75,
      "note": "Per side. Elbow to the hip."
     },
     {
      "slug": "cable-crossover-rear-delt-fly",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "dumbbell-shrug",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9",
      "rest": 75,
      "note": "1 s hold at the top."
     },
     {
      "slug": "dumbbell-incline-curl",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9-10",
      "rest": 75,
      "note": "Arms hang behind the body for a big stretch."
     },
     {
      "slug": "dumbbell-hammer-curl",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "10",
      "rest": 60,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 1 · Quads",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "barbell-squat",
      "warm": 3,
      "sets": 1,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8",
      "rest": 240,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Heavy top set."
     },
     {
      "slug": "barbell-squat",
      "warm": 0,
      "sets": 2,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8",
      "rest": 180,
      "note": "Back-off sets: about 15% lighter."
     },
     {
      "slug": "barbell-romanian-deadlift",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8",
      "rest": 150,
      "note": "Hips back until the hamstrings are fully stretched."
     },
     {
      "slug": "machine-leg-press",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "8-9",
      "rest": 150,
      "note": "Go as deep as your lower back allows."
     },
     {
      "slug": "machine-leg-extension",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 75,
      "note": "Last set: add 4-6 partial reps in the stretched half of the movement."
     },
     {
      "slug": "seated-leg-curl",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9-10",
      "rest": 75,
      "note": "Lean forward to stretch the hamstrings more."
     },
     {
      "slug": "standing-calf-raise-machine",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9-10",
      "rest": 60,
      "note": "2 s pause at the bottom stretch."
     }
    ]
   },
   {
    "name": "Push 2 · Shoulders",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "barbell-overhead-press",
      "warm": 3,
      "sets": 3,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8",
      "rest": 180,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Glutes tight, no lean-back."
     },
     {
      "slug": "barbell-incline-bench-press",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 150,
      "note": ""
     },
     {
      "slug": "parralel-bar-dips",
      "warm": 1,
      "sets": 2,
      "reps": 8,
      "repsHi": 12,
      "rpe": "9",
      "rest": 120,
      "note": "Lean forward slightly, sink deep."
     },
     {
      "slug": "cable-low-to-high-fly",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "dumbbell-lateral-raise",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "10",
      "rest": 60,
      "note": "Last set: drop the weight ~30% and keep going."
     },
     {
      "slug": "ez-bar-skullcrusher",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9",
      "rest": 75,
      "note": "Lower the bar behind the head for more stretch."
     },
     {
      "slug": "cable-single-arm-rope-pushdown",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "10",
      "rest": 45,
      "note": "Per arm."
     }
    ]
   },
   {
    "name": "Pull 2 · Upper back",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "barbell-deadlift",
      "warm": 3,
      "sets": 1,
      "reps": 3,
      "repsHi": 5,
      "rpe": "8",
      "rest": 240,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Heavy top set, reset each rep."
     },
     {
      "slug": "chest-supported-t-bar-row",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 150,
      "note": "Squeeze the shoulder blades together."
     },
     {
      "slug": "lat-pulldown",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "cable-rope-pullover",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 75,
      "note": "Arms nearly straight, stretch at the top."
     },
     {
      "slug": "machine-face-pulls",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "barbell-curl",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "9",
      "rest": 90,
      "note": "EZ bar is fine."
     },
     {
      "slug": "bayesian-curl",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "10",
      "rest": 60,
      "note": "Per arm, facing away from the cable."
     }
    ]
   },
   {
    "name": "Legs 2 · Hamstrings & glutes",
    "program": "Hypertrophy PPL · 1 Base · weeks 1-6",
    "items": [
     {
      "slug": "lying-leg-curl",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9-10",
      "rest": 90,
      "note": "Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Hamstrings first today."
     },
     {
      "slug": "machine-hack-squat",
      "warm": 2,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 180,
      "note": "Deep, controlled reps."
     },
     {
      "slug": "barbell-hip-thrust",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 12,
      "rpe": "8-9",
      "rest": 150,
      "note": "1 s squeeze at the top."
     },
     {
      "slug": "bulgarian-split-squat",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "9",
      "rest": 120,
      "note": "Per leg. Lean forward for more glute."
     },
     {
      "slug": "machine-hip-adduction",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "calf-raise-seated",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "kneeling-cable-crunch",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 15,
      "rpe": "9",
      "rest": 60,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 1 · Chest",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "barbell-bench-press",
      "warm": 3,
      "sets": 2,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 240,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Hard, but leave a rep in the tank on bench."
     },
     {
      "slug": "dumbbell-incline-bench-press",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": "One all-out set."
     },
     {
      "slug": "machine-pec-fly",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-lateral-raise",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-tricep-extension",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     }
    ]
   },
   {
    "name": "Pull 1 · Lats",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "weighted-pull-ups",
      "warm": 2,
      "sets": 2,
      "reps": 4,
      "repsHi": 6,
      "rpe": "10",
      "rest": 180,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Add weight; last rep is the last one you can do with clean form."
     },
     {
      "slug": "hammer-strength-iso-lateral-row",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "reverse-pec-deck",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-preacher-curl",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 1 · Quads",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "barbell-squat",
      "warm": 4,
      "sets": 2,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 240,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Hard, but not to failure on squats."
     },
     {
      "slug": "machine-leg-press",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "seated-leg-curl",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "standing-calf-raise-machine",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-crunch",
      "warm": 0,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 90,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 2 · Shoulders",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "barbell-overhead-press",
      "warm": 3,
      "sets": 2,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 240,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-chest-press",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "parralel-bar-dips",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": "Add weight if you can do more than 8."
     },
     {
      "slug": "cable-low-single-arm-lateral-raise",
      "warm": 0,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 90,
      "note": "Per side."
     },
     {
      "slug": "ez-bar-skullcrusher",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     }
    ]
   },
   {
    "name": "Pull 2 · Upper back",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "barbell-deadlift",
      "warm": 4,
      "sets": 1,
      "reps": 4,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 240,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days). Hard, but not to failure on deadlifts."
     },
     {
      "slug": "machine-neutral-row",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "machine-pulldown",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "barbell-shrug",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "dumbbell-hammer-curl",
      "warm": 0,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 2 · Hamstrings & glutes",
    "program": "Hypertrophy PPL · 2 Max effort · weeks 7-10",
    "items": [
     {
      "slug": "lying-leg-curl",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": "Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-hack-squat",
      "warm": 3,
      "sets": 2,
      "reps": 4,
      "repsHi": 6,
      "rpe": "9-10",
      "rest": 240,
      "note": "Machine keeps failure safe; stop if form breaks."
     },
     {
      "slug": "barbell-hip-thrust",
      "warm": 2,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "9-10",
      "rest": 180,
      "note": ""
     },
     {
      "slug": "machine-leg-extension",
      "warm": 1,
      "sets": 1,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "calf-raise-seated",
      "warm": 1,
      "sets": 2,
      "reps": 6,
      "repsHi": 8,
      "rpe": "10",
      "rest": 90,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 1 · Chest",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "smith-machine-incline-bench-press",
      "warm": 2,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "8-9",
      "rest": 120,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-chest-press",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-bench-chest-fly",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "selectorized-overhead-press-machine",
      "warm": 1,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "machine-lateral-raise",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9-10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-pushdown",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-overhead-tricep-extension",
      "warm": 0,
      "sets": 2,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Pull 1 · Lats",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "lat-pulldown",
      "warm": 1,
      "sets": 4,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-seated-cable-row",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "straight-arm-lat-pulldown",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9-10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "reverse-pec-deck",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-30-degree-shrug",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-bar-curl",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-hammer-curl",
      "warm": 0,
      "sets": 2,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 1 · Quads",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "machine-hack-squat",
      "warm": 2,
      "sets": 4,
      "reps": 12,
      "repsHi": 15,
      "rpe": "8-9",
      "rest": 150,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-leg-press",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-leg-extension",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "dumbbell-stiff-leg-deadlift",
      "warm": 1,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "seated-leg-curl",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "standing-calf-raise-machine",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "machine-crunch",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 2 · Shoulders",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "dumbbell-incline-bench-press",
      "warm": 1,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 120,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-pec-fly",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "dumbbell-seated-overhead-press",
      "warm": 1,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-low-single-arm-lateral-raise",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 30,
      "note": "Per side."
     },
     {
      "slug": "machine-dips",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "cable-overhead-straight-bar-extensions",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-single-arm-rope-pushdown",
      "warm": 0,
      "sets": 2,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 30,
      "note": "Per arm."
     }
    ]
   },
   {
    "name": "Pull 2 · Upper back",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "neutral-grip-lat-pulldown",
      "warm": 1,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "chest-supported-dumbbell-row",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-rope-pullover",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "machine-face-pulls",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "dumbbell-shrug",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "dumbbell-incline-curl",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "machine-preacher-curl",
      "warm": 0,
      "sets": 2,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 2 · Hamstrings & glutes",
    "program": "Hypertrophy PPL · 3 High volume · weeks 11-12",
    "items": [
     {
      "slug": "lying-leg-curl",
      "warm": 1,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 60,
      "note": "High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "smith-machine-squat",
      "warm": 2,
      "sets": 4,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "barbell-hip-thrust",
      "warm": 1,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "dumbbell-walking-lunges",
      "warm": 0,
      "sets": 2,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 90,
      "note": "Per leg."
     },
     {
      "slug": "machine-hip-abduction",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "calf-raise-seated",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "10",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "hanging-leg-raise",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "9",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 1 · Chest",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "smith-machine-incline-bench-press",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 120,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-chest-press",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-bench-chest-fly",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "selectorized-overhead-press-machine",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "machine-lateral-raise",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-pushdown",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-overhead-tricep-extension",
      "warm": 0,
      "sets": 1,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Pull 1 · Lats",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "lat-pulldown",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-seated-cable-row",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "straight-arm-lat-pulldown",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "reverse-pec-deck",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-30-degree-shrug",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-bar-curl",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-rope-hammer-curl",
      "warm": 0,
      "sets": 1,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 1 · Quads",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "machine-hack-squat",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 150,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-leg-press",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "machine-leg-extension",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "dumbbell-stiff-leg-deadlift",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "seated-leg-curl",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "standing-calf-raise-machine",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "machine-crunch",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Push 2 · Shoulders",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "dumbbell-incline-bench-press",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 120,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "machine-pec-fly",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "dumbbell-seated-overhead-press",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-low-single-arm-lateral-raise",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 30,
      "note": ""
     },
     {
      "slug": "machine-dips",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "cable-overhead-straight-bar-extensions",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "cable-single-arm-rope-pushdown",
      "warm": 0,
      "sets": 1,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 30,
      "note": ""
     }
    ]
   },
   {
    "name": "Pull 2 · Upper back",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "neutral-grip-lat-pulldown",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "chest-supported-dumbbell-row",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "cable-rope-pullover",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "machine-face-pulls",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "dumbbell-shrug",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "dumbbell-incline-curl",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "machine-preacher-curl",
      "warm": 0,
      "sets": 1,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     }
    ]
   },
   {
    "name": "Legs 2 · Hamstrings & glutes",
    "program": "Hypertrophy PPL · 4 Deload · week 13",
    "items": [
     {
      "slug": "lying-leg-curl",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 60,
      "note": "Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger. First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days)."
     },
     {
      "slug": "smith-machine-squat",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "barbell-hip-thrust",
      "warm": 1,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "dumbbell-walking-lunges",
      "warm": 0,
      "sets": 1,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 90,
      "note": ""
     },
     {
      "slug": "machine-hip-abduction",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "calf-raise-seated",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "hanging-leg-raise",
      "warm": 0,
      "sets": 2,
      "reps": 10,
      "repsHi": 12,
      "rpe": "6-7",
      "rest": 45,
      "note": ""
     }
    ]
   }
  ]
 },
 {
  "key": "Athletic KB",
  "title": "Athletic kettlebell",
  "tag": "Athletic build · kettlebells · 3 days/week",
  "blurb": "A 12-week kettlebell plan in three phases: learn the movements, build strength and power with heavier bells, then turn it into conditioning with EMOMs and short rest. Every day mixes an explosive hinge, a leg exercise, a press and a row, and finishes with loaded carries or core work.",
  "phases": [
   "1 Foundation · weeks 1-4",
   "2 Strength & power · weeks 5-8",
   "3 Conditioning · weeks 9-12"
  ],
  "routines": [
   {
    "name": "Day A · Hinge & press",
    "program": "Athletic KB · 1 Foundation · weeks 1-4",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Foundation phase: learn each movement with a moderate bell, finishing sets with 2-3 good reps left. Add reps week to week. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-sumo-deadlift",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "7",
      "rest": 75,
      "note": "Learn the hinge: hips back, flat back, stand tall."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": null,
      "rpe": "7",
      "rest": 60,
      "note": "Snap the hips; arms are just hooks. Stop each set while it still looks crisp."
     },
     {
      "slug": "kettlebell-goblet-squat",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 12,
      "rpe": "7-8",
      "rest": 75,
      "note": "Elbows inside the knees, sit deep."
     },
     {
      "slug": "kettlebell-floor-press",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 12,
      "rpe": "7-8",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "kettlebell-single-arm-row",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "7-8",
      "rest": 60,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-suitcase-carry",
      "warm": 0,
      "sets": 3,
      "reps": 30,
      "repsHi": null,
      "rpe": "",
      "rest": 60,
      "note": "Seconds per side. Stay perfectly upright."
     }
    ]
   },
   {
    "name": "Day B · Get-up & lunge",
    "program": "Athletic KB · 1 Foundation · weeks 1-4",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Foundation phase: learn each movement with a moderate bell, finishing sets with 2-3 good reps left. Add reps week to week. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-turkish-get-up",
      "warm": 0,
      "sets": 3,
      "reps": 1,
      "repsHi": 2,
      "rpe": "7",
      "rest": 60,
      "note": "Per side. Light bell, learn every step slowly."
     },
     {
      "slug": "kettlebell-romanian-deadlift",
      "warm": 1,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "7-8",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "kettlebell-walking-lunges",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "7-8",
      "rest": 75,
      "note": "Per leg."
     },
     {
      "slug": "two-arm-kettlebell-military-press",
      "warm": 1,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "7-8",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "kettlebell-gorilla-row",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "7-8",
      "rest": 60,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-hip-thrust",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "8",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "kettlebell-farmers-carry",
      "warm": 0,
      "sets": 2,
      "reps": 30,
      "repsHi": 40,
      "rpe": "",
      "rest": 60,
      "note": "Seconds."
     }
    ]
   },
   {
    "name": "Day C · Swing & stability",
    "program": "Athletic KB · 1 Foundation · weeks 1-4",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Foundation phase: learn each movement with a moderate bell, finishing sets with 2-3 good reps left. Add reps week to week. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 0,
      "sets": 5,
      "reps": 10,
      "repsHi": null,
      "rpe": "7-8",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "kettlebell-assisted-bulgarian-split-squat",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "7-8",
      "rest": 75,
      "note": "Per leg."
     },
     {
      "slug": "kettlebell-seated-overhead-press",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "7-8",
      "rest": 75,
      "note": ""
     },
     {
      "slug": "kettlebell-row",
      "warm": 0,
      "sets": 3,
      "reps": 10,
      "repsHi": 12,
      "rpe": "7-8",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "kettlebell-windmill",
      "warm": 0,
      "sets": 2,
      "reps": 5,
      "repsHi": null,
      "rpe": "7",
      "rest": 45,
      "note": "Per side. Light bell, eyes on it."
     },
     {
      "slug": "kettlebell-farmers-carry",
      "warm": 0,
      "sets": 3,
      "reps": 40,
      "repsHi": null,
      "rpe": "",
      "rest": 60,
      "note": "Seconds."
     }
    ]
   },
   {
    "name": "Day A · Hinge & press",
    "program": "Athletic KB · 2 Strength & power · weeks 5-8",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Strength & power phase: heavier bells, fewer reps, every rep fast and crisp. Rest fully between sets. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 1,
      "sets": 6,
      "reps": 8,
      "repsHi": null,
      "rpe": "8",
      "rest": 75,
      "note": "Heavier bell. Every rep explosive; stop when speed drops."
     },
     {
      "slug": "double-kettlebell-clean-and-press",
      "warm": 1,
      "sets": 5,
      "reps": 3,
      "repsHi": 5,
      "rpe": "8-9",
      "rest": 150,
      "note": "Two bells. Clean, brace, press. Quality over reps."
     },
     {
      "slug": "kettlebell-goblet-squat",
      "warm": 1,
      "sets": 4,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 120,
      "note": "Heaviest bell you can hold well."
     },
     {
      "slug": "kettlebell-renegade-rows",
      "warm": 0,
      "sets": 4,
      "reps": 5,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 90,
      "note": "Per side. Wide feet, hips square."
     },
     {
      "slug": "kettlebell-farmers-carry",
      "warm": 0,
      "sets": 4,
      "reps": 30,
      "repsHi": 40,
      "rpe": "",
      "rest": 90,
      "note": "Seconds. Heavy bells."
     }
    ]
   },
   {
    "name": "Day B · Get-up & lunge",
    "program": "Athletic KB · 2 Strength & power · weeks 5-8",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Strength & power phase: heavier bells, fewer reps, every rep fast and crisp. Rest fully between sets. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-turkish-get-up",
      "warm": 1,
      "sets": 4,
      "reps": 1,
      "repsHi": 2,
      "rpe": "8",
      "rest": 90,
      "note": "Per side. Heavier than phase 1, same control."
     },
     {
      "slug": "single-leg-kettlebell-romanian-deadlift-deficit",
      "warm": 0,
      "sets": 4,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 90,
      "note": "Per leg. Balance and hamstrings."
     },
     {
      "slug": "kettlebell-push-press",
      "warm": 1,
      "sets": 5,
      "reps": 3,
      "repsHi": 5,
      "rpe": "8-9",
      "rest": 120,
      "note": "Per side. Quick dip, drive with the legs."
     },
     {
      "slug": "kettlebell-assisted-bulgarian-split-squat",
      "warm": 0,
      "sets": 3,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 90,
      "note": "Per leg, heavier bell."
     },
     {
      "slug": "kettlebell-gorilla-row",
      "warm": 0,
      "sets": 4,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 90,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-suitcase-carry",
      "warm": 0,
      "sets": 3,
      "reps": 30,
      "repsHi": 40,
      "rpe": "",
      "rest": 75,
      "note": "Seconds per side."
     }
    ]
   },
   {
    "name": "Day C · Swing & stability",
    "program": "Athletic KB · 2 Strength & power · weeks 5-8",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Strength & power phase: heavier bells, fewer reps, every rep fast and crisp. Rest fully between sets. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 0,
      "sets": 10,
      "reps": 5,
      "repsHi": null,
      "rpe": "8-9",
      "rest": 45,
      "note": "Power sets: 5 heavy, fast swings, 45 s rest. Ten rounds."
     },
     {
      "slug": "kettlebell-thruster",
      "warm": 1,
      "sets": 4,
      "reps": 5,
      "repsHi": 6,
      "rpe": "8-9",
      "rest": 120,
      "note": ""
     },
     {
      "slug": "plyometric-kettlebell-push-up",
      "warm": 0,
      "sets": 4,
      "reps": 5,
      "repsHi": null,
      "rpe": "8",
      "rest": 90,
      "note": "Max height each rep."
     },
     {
      "slug": "kettlebell-sumo-deadlift",
      "warm": 1,
      "sets": 4,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 120,
      "note": "Heaviest bell, slow lowering."
     },
     {
      "slug": "kettlebell-windmill",
      "warm": 0,
      "sets": 3,
      "reps": 3,
      "repsHi": 5,
      "rpe": "8",
      "rest": 60,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-row-single",
      "warm": 0,
      "sets": 3,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 75,
      "note": "Per side. Heavy, pause at the top."
     },
     {
      "slug": "kettlebell-hip-thrust",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 75,
      "note": "2 s squeeze at the top."
     },
     {
      "slug": "kettlebell-suitcase-carry",
      "warm": 0,
      "sets": 2,
      "reps": 30,
      "repsHi": 40,
      "rpe": "",
      "rest": 60,
      "note": "Seconds per side."
     }
    ]
   },
   {
    "name": "Day A · Hinge & press",
    "program": "Athletic KB · 3 Conditioning · weeks 9-12",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Conditioning phase: lighter bells, more reps, short rest. Week 12 is a deload: half the sets, easy pace. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 0,
      "sets": 10,
      "reps": 15,
      "repsHi": null,
      "rpe": "8",
      "rest": 45,
      "note": "EMOM: 15 swings at the start of every minute for 10 minutes."
     },
     {
      "slug": "kettlebell-thruster",
      "warm": 0,
      "sets": 4,
      "reps": 10,
      "repsHi": null,
      "rpe": "8-9",
      "rest": 60,
      "note": ""
     },
     {
      "slug": "kettlebell-renegade-rows",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 45,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-walking-lunges",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": null,
      "rpe": "8-9",
      "rest": 45,
      "note": "Per leg."
     },
     {
      "slug": "kettlebell-farmers-carry",
      "warm": 0,
      "sets": 3,
      "reps": 45,
      "repsHi": 60,
      "rpe": "",
      "rest": 45,
      "note": "Seconds."
     }
    ]
   },
   {
    "name": "Day B · Get-up & lunge",
    "program": "Athletic KB · 3 Conditioning · weeks 9-12",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Conditioning phase: lighter bells, more reps, short rest. Week 12 is a deload: half the sets, easy pace. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-turkish-get-up",
      "warm": 0,
      "sets": 3,
      "reps": 2,
      "repsHi": null,
      "rpe": "7",
      "rest": 45,
      "note": "Per side. Moderate bell, smooth and continuous."
     },
     {
      "slug": "double-kettlebell-clean-and-press",
      "warm": 0,
      "sets": 5,
      "reps": 6,
      "repsHi": 8,
      "rpe": "8-9",
      "rest": 60,
      "note": "Moderate bells, steady pace, short rest."
     },
     {
      "slug": "kettlebell-goblet-squat",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": 20,
      "rpe": "8-9",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "kettlebell-single-arm-row",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": 15,
      "rpe": "8-9",
      "rest": 30,
      "note": "Per side."
     },
     {
      "slug": "plyometric-kettlebell-push-up",
      "warm": 0,
      "sets": 3,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "kettlebell-suitcase-carry",
      "warm": 0,
      "sets": 3,
      "reps": 45,
      "repsHi": null,
      "rpe": "",
      "rest": 30,
      "note": "Seconds per side."
     }
    ]
   },
   {
    "name": "Day C · Swing & stability",
    "program": "Athletic KB · 3 Conditioning · weeks 9-12",
    "items": [
     {
      "slug": "kettlebell-halo",
      "warm": 0,
      "sets": 2,
      "reps": 20,
      "repsHi": 30,
      "rpe": "",
      "rest": 30,
      "note": "Conditioning phase: lighter bells, more reps, short rest. Week 12 is a deload: half the sets, easy pace. First: 3-5 min jump rope or brisk walk, then hip circles and arm swings. Warm-up. Slow circles, switch direction each set."
     },
     {
      "slug": "kettlebell-swing",
      "warm": 0,
      "sets": 5,
      "reps": 20,
      "repsHi": null,
      "rpe": "8-9",
      "rest": 45,
      "note": "5 rounds of 20 hard swings."
     },
     {
      "slug": "kettlebell-push-press",
      "warm": 0,
      "sets": 4,
      "reps": 8,
      "repsHi": 10,
      "rpe": "8-9",
      "rest": 45,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-sumo-deadlift",
      "warm": 0,
      "sets": 4,
      "reps": 15,
      "repsHi": null,
      "rpe": "8",
      "rest": 45,
      "note": ""
     },
     {
      "slug": "kettlebell-gorilla-row",
      "warm": 0,
      "sets": 3,
      "reps": 12,
      "repsHi": null,
      "rpe": "8-9",
      "rest": 45,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-hip-thrust",
      "warm": 0,
      "sets": 3,
      "reps": 15,
      "repsHi": 20,
      "rpe": "9",
      "rest": 30,
      "note": ""
     },
     {
      "slug": "kettlebell-windmill",
      "warm": 0,
      "sets": 2,
      "reps": 5,
      "repsHi": null,
      "rpe": "7",
      "rest": 30,
      "note": "Per side."
     },
     {
      "slug": "kettlebell-farmers-carry",
      "warm": 0,
      "sets": 2,
      "reps": 60,
      "repsHi": null,
      "rpe": "",
      "rest": 60,
      "note": "Seconds. Finisher."
     }
    ]
   }
  ]
 }
];
