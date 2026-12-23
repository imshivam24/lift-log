"""Designs a 13-week hypertrophy PPL inspired by Jeff Nippard's three-phase push/pull/legs approach.
Exercise selection and set/rep prescriptions are original; not affiliated with or endorsed by Jeff Nippard.
Phases:
Base (wk 1-6) -> Max effort (wk 7-10) -> High volume (wk 11-12) -> Deload (wk 13).
Selection rules applied:
 - each muscle trained directly twice a week (two Push/Pull/Legs rotations per week)
 - one heavy compound first each day, then compounds, then isolations
 - prefer exercises that load the muscle at long length (incline curls, overhead extensions, seated leg curls, deep presses, flyes)
 - Max effort phase uses stable machines/supported lifts so going to failure is safe
 - High volume phase uses machines and cables that suit 15-20 reps
Outputs programs.js for the app and prints a weekly volume table."""
import json, sys, copy

data_js, out_js = sys.argv[1], sys.argv[2]
s = open(data_js, encoding='utf-8').read()
EX = {e['slug']: e for e in json.loads(s[s.index('['):s.rindex(']') + 1])}

def E(slug, warm, sets, reps, hi, rpe, rest, note=''):
    assert slug in EX, slug
    return {'slug': slug, 'warm': warm, 'sets': sets, 'reps': reps, 'repsHi': hi, 'rpe': rpe, 'rest': rest, 'note': note}

LP = 'Last set: add 4-6 partial reps in the stretched half of the movement.'
BASE = [
  ('Push 1 · Chest', [
    E('barbell-bench-press', 3, 1, 4, 6, '8', 240, 'Heavy top set. Pause each rep briefly on the chest.'),
    E('barbell-bench-press', 0, 2, 8, 10, '8-9', 180, 'Back-off sets: about 15% lighter than the top set.'),
    E('dumbbell-incline-bench-press', 1, 3, 10, 12, '8-9', 150, 'Let the dumbbells sink deep at the bottom.'),
    E('machine-pec-fly', 0, 2, 12, 15, '9-10', 75, LP),
    E('selectorized-overhead-press-machine', 1, 3, 10, 12, '8-9', 120),
    E('leaning-cable-lateral-raise', 0, 3, 12, 15, '9-10', 60, 'Per side. Last set: rest 5 breaths, then mini-sets of 3-4 until you stall.'),
    E('cable-rope-overhead-tricep-extension', 0, 3, 10, 12, '9-10', 75, 'Full stretch behind the head.'),
  ]),
  ('Pull 1 · Lats', [
    E('weighted-pull-ups', 2, 3, 6, 8, '8-9', 180, 'Bodyweight if you can\'t get 6. Dead hang at the bottom.'),
    E('machine-seated-cable-row', 1, 3, 10, 12, '8-9', 150, 'Let the shoulders reach forward at the start of each rep.'),
    E('single-arm-lat-pulldown', 0, 2, 12, 15, '9-10', 75, 'Per side. Elbow to the hip.'),
    E('cable-crossover-rear-delt-fly', 0, 3, 12, 15, '9-10', 60),
    E('dumbbell-shrug', 0, 2, 10, 12, '9', 75, '1 s hold at the top.'),
    E('dumbbell-incline-curl', 0, 3, 10, 12, '9-10', 75, 'Arms hang behind the body for a big stretch.'),
    E('dumbbell-hammer-curl', 0, 2, 10, 12, '10', 60),
  ]),
  ('Legs 1 · Quads', [
    E('barbell-squat', 3, 1, 4, 6, '8', 240, 'Heavy top set.'),
    E('barbell-squat', 0, 2, 8, 10, '8', 180, 'Back-off sets: about 15% lighter.'),
    E('barbell-romanian-deadlift', 1, 3, 8, 10, '8', 150, 'Hips back until the hamstrings are fully stretched.'),
    E('machine-leg-press', 1, 3, 10, 12, '8-9', 150, 'Go as deep as your lower back allows.'),
    E('machine-leg-extension', 0, 3, 12, 15, '9-10', 75, LP),
    E('seated-leg-curl', 0, 3, 10, 12, '9-10', 75, 'Lean forward to stretch the hamstrings more.'),
    E('standing-calf-raise-machine', 0, 3, 10, 12, '9-10', 60, '2 s pause at the bottom stretch.'),
  ]),
  ('Push 2 · Shoulders', [
    E('barbell-overhead-press', 3, 3, 6, 8, '8', 180, 'Glutes tight, no lean-back.'),
    E('barbell-incline-bench-press', 1, 3, 8, 10, '8-9', 150),
    E('parralel-bar-dips', 1, 2, 8, 12, '9', 120, 'Lean forward slightly, sink deep.'),
    E('cable-low-to-high-fly', 0, 3, 12, 15, '9-10', 75),
    E('dumbbell-lateral-raise', 0, 3, 12, 15, '10', 60, 'Last set: drop the weight ~30% and keep going.'),
    E('ez-bar-skullcrusher', 0, 3, 10, 12, '9', 75, 'Lower the bar behind the head for more stretch.'),
    E('cable-single-arm-rope-pushdown', 0, 2, 12, 15, '10', 45, 'Per arm.'),
  ]),
  ('Pull 2 · Upper back', [
    E('barbell-deadlift', 3, 1, 3, 5, '8', 240, 'Heavy top set, reset each rep.'),
    E('chest-supported-t-bar-row', 1, 3, 8, 10, '8-9', 150, 'Squeeze the shoulder blades together.'),
    E('lat-pulldown', 1, 3, 10, 12, '9', 120),
    E('cable-rope-pullover', 0, 2, 12, 15, '9-10', 75, 'Arms nearly straight, stretch at the top.'),
    E('machine-face-pulls', 0, 3, 12, 15, '9-10', 60),
    E('barbell-curl', 0, 3, 8, 10, '9', 90, 'EZ bar is fine.'),
    E('bayesian-curl', 0, 2, 12, 15, '10', 60, 'Per arm, facing away from the cable.'),
  ]),
  ('Legs 2 · Hamstrings & glutes', [
    E('lying-leg-curl', 1, 3, 10, 12, '9-10', 90, 'Hamstrings first today.'),
    E('machine-hack-squat', 2, 3, 8, 10, '8-9', 180, 'Deep, controlled reps.'),
    E('barbell-hip-thrust', 1, 3, 8, 12, '8-9', 150, '1 s squeeze at the top.'),
    E('bulgarian-split-squat', 0, 2, 10, 12, '9', 120, 'Per leg. Lean forward for more glute.'),
    E('machine-hip-adduction', 0, 2, 12, 15, '9-10', 60),
    E('calf-raise-seated', 0, 3, 12, 15, '9-10', 60),
    E('kneeling-cable-crunch', 0, 3, 10, 15, '9', 60),
  ]),
]

MAX = [
  ('Push 1 · Chest', [
    E('barbell-bench-press', 3, 2, 4, 6, '8-9', 240, 'Hard, but leave a rep in the tank on bench.'),
    E('dumbbell-incline-bench-press', 1, 1, 6, 8, '10', 180, 'One all-out set.'),
    E('machine-pec-fly', 1, 1, 6, 8, '10', 120),
    E('machine-lateral-raise', 1, 2, 6, 8, '10', 120),
    E('machine-tricep-extension', 1, 2, 6, 8, '10', 120),
  ]),
  ('Pull 1 · Lats', [
    E('weighted-pull-ups', 2, 2, 4, 6, '10', 180, 'Add weight; last rep is the last one you can do with clean form.'),
    E('hammer-strength-iso-lateral-row', 1, 2, 6, 8, '10', 180),
    E('reverse-pec-deck', 1, 1, 6, 8, '10', 120),
    E('machine-preacher-curl', 1, 2, 6, 8, '10', 120),
  ]),
  ('Legs 1 · Quads', [
    E('barbell-squat', 4, 2, 4, 6, '8-9', 240, 'Hard, but not to failure on squats.'),
    E('machine-leg-press', 1, 1, 6, 8, '10', 180),
    E('seated-leg-curl', 1, 2, 6, 8, '10', 120),
    E('standing-calf-raise-machine', 1, 2, 6, 8, '10', 120),
    E('machine-crunch', 0, 2, 6, 8, '10', 90),
  ]),
  ('Push 2 · Shoulders', [
    E('barbell-overhead-press', 3, 2, 4, 6, '8-9', 240),
    E('machine-chest-press', 1, 2, 6, 8, '10', 180),
    E('parralel-bar-dips', 1, 1, 6, 8, '10', 180, 'Add weight if you can do more than 8.'),
    E('cable-low-single-arm-lateral-raise', 0, 2, 6, 8, '10', 90, 'Per side.'),
    E('ez-bar-skullcrusher', 1, 2, 6, 8, '10', 120),
  ]),
  ('Pull 2 · Upper back', [
    E('barbell-deadlift', 4, 1, 4, 6, '8-9', 240, 'Hard, but not to failure on deadlifts.'),
    E('machine-neutral-row', 1, 2, 6, 8, '10', 180),
    E('machine-pulldown', 1, 2, 6, 8, '10', 180),
    E('barbell-shrug', 1, 1, 6, 8, '10', 120),
    E('dumbbell-hammer-curl', 0, 2, 6, 8, '10', 120),
  ]),
  ('Legs 2 · Hamstrings & glutes', [
    E('lying-leg-curl', 1, 2, 6, 8, '10', 120),
    E('machine-hack-squat', 3, 2, 4, 6, '9-10', 240, 'Machine keeps failure safe; stop if form breaks.'),
    E('barbell-hip-thrust', 2, 2, 6, 8, '9-10', 180),
    E('machine-leg-extension', 1, 1, 6, 8, '10', 120),
    E('calf-raise-seated', 1, 2, 6, 8, '10', 90),
  ]),
]

HIGH = [
  ('Push 1 · Chest', [
    E('smith-machine-incline-bench-press', 2, 3, 12, 15, '8-9', 120),
    E('machine-chest-press', 0, 3, 15, 20, '9', 90),
    E('cable-bench-chest-fly', 0, 3, 15, 20, '9-10', 60),
    E('selectorized-overhead-press-machine', 1, 3, 15, 20, '9', 90),
    E('machine-lateral-raise', 0, 4, 15, 20, '9-10', 45),
    E('cable-rope-pushdown', 0, 4, 15, 20, '10', 45),
    E('cable-rope-overhead-tricep-extension', 0, 2, 15, 20, '10', 45),
  ]),
  ('Pull 1 · Lats', [
    E('lat-pulldown', 1, 4, 12, 15, '9', 90),
    E('machine-seated-cable-row', 0, 3, 15, 20, '9', 90),
    E('straight-arm-lat-pulldown', 0, 3, 15, 20, '9-10', 60),
    E('reverse-pec-deck', 0, 3, 15, 20, '10', 45),
    E('cable-30-degree-shrug', 0, 3, 15, 20, '9', 45),
    E('cable-bar-curl', 0, 4, 15, 20, '10', 45),
    E('cable-rope-hammer-curl', 0, 2, 15, 20, '10', 45),
  ]),
  ('Legs 1 · Quads', [
    E('machine-hack-squat', 2, 4, 12, 15, '8-9', 150),
    E('machine-leg-press', 0, 4, 15, 20, '9', 120),
    E('machine-leg-extension', 0, 4, 15, 20, '10', 60),
    E('dumbbell-stiff-leg-deadlift', 1, 3, 12, 15, '9', 90),
    E('seated-leg-curl', 0, 4, 15, 20, '10', 60),
    E('standing-calf-raise-machine', 0, 4, 15, 20, '10', 45),
    E('machine-crunch', 0, 3, 15, 20, '9', 45),
  ]),
  ('Push 2 · Shoulders', [
    E('dumbbell-incline-bench-press', 1, 3, 12, 15, '9', 120),
    E('machine-pec-fly', 0, 3, 15, 20, '10', 60),
    E('dumbbell-seated-overhead-press', 1, 3, 12, 15, '9', 90),
    E('cable-low-single-arm-lateral-raise', 0, 3, 15, 20, '10', 30, 'Per side.'),
    E('machine-dips', 0, 3, 15, 20, '9', 75),
    E('cable-overhead-straight-bar-extensions', 0, 3, 15, 20, '10', 45),
    E('cable-single-arm-rope-pushdown', 0, 2, 15, 20, '10', 30, 'Per arm.'),
  ]),
  ('Pull 2 · Upper back', [
    E('neutral-grip-lat-pulldown', 1, 3, 12, 15, '9', 90),
    E('chest-supported-dumbbell-row', 0, 3, 12, 15, '9', 90),
    E('cable-rope-pullover', 0, 3, 15, 20, '10', 60),
    E('machine-face-pulls', 0, 3, 15, 20, '10', 45),
    E('dumbbell-shrug', 0, 3, 15, 20, '9', 45),
    E('dumbbell-incline-curl', 0, 3, 15, 20, '10', 45),
    E('machine-preacher-curl', 0, 2, 15, 20, '10', 45),
  ]),
  ('Legs 2 · Hamstrings & glutes', [
    E('lying-leg-curl', 1, 4, 15, 20, '10', 60),
    E('smith-machine-squat', 2, 4, 12, 15, '9', 120),
    E('barbell-hip-thrust', 1, 3, 15, 20, '9', 90),
    E('dumbbell-walking-lunges', 0, 2, 12, 15, '9', 90, 'Per leg.'),
    E('machine-hip-abduction', 0, 3, 15, 20, '10', 45),
    E('calf-raise-seated', 0, 4, 15, 20, '10', 45),
    E('hanging-leg-raise', 0, 3, 12, 15, '9', 45),
  ]),
]

def deload(days):
    out = []
    for name, items in copy.deepcopy(days):
        for it in items:
            it['sets'] = max(1, round(it['sets'] / 2)); it['reps'], it['repsHi'] = 10, 12
            it['rpe'] = '6-7'; it['warm'] = min(it['warm'], 1); it['note'] = ''
        out.append((name, items))
    return out

PREFIX = 'Hypertrophy PPL'
PHASES = [
  ('1 Base · weeks 1-6', BASE, 'Base phase: moderate volume, mostly 10-12 reps. Compounds stop 1-2 reps short of failure, isolations about 1 short. Add reps each week; at the top of the range, add weight.'),
  ('2 Max effort · weeks 7-10', MAX, 'Max-effort phase: few sets of 4-8 reps taken to a true last rep. Hit the top of the range? Add weight next time.'),
  ('3 High volume · weeks 11-12', HIGH, 'High-volume phase: lots of sets of 12-20 reps. Use what you learned about failure: finish sets 0-2 reps short.'),
  ('4 Deload · week 13', deload(HIGH), 'Deload: half the sets, about 20% lighter, nowhere near failure. Then start again at phase 1, a little stronger.'),
]
WARM = 'First: ~5 min easy cardio, then leg swings (leg days) or arm swings and band external rotations (upper days).'

routines = []
for label, days, phase_note in PHASES:
    for name, items in days:
        items = copy.deepcopy(items)
        items[0]['note'] = (phase_note + ' ' + WARM + ' ' + items[0]['note']).strip()
        routines.append({'name': name, 'program': f'{PREFIX} · {label}', 'items': items})

# ---- weekly volume per muscle (working sets; primary = 1, secondary = 0.5); each phase's 6 days = 1 week ----
MUS = ['Chest', 'Back', 'Shoulders', 'Trapezius', 'Biceps', 'Triceps', 'Quadriceps', 'Hamstrings', 'Glutes', 'Calves', 'Core']
print(f"{'phase':28}" + ''.join(f'{m[:6]:>8}' for m in MUS) + '   ex/day      sets/day')
for label, days, _ in PHASES:
    vol = {m: 0.0 for m in MUS}
    for _, items in days:
        for it in items:
            e = EX[it['slug']]
            for m in e['primaryMuscles']:
                if m in vol: vol[m] += it['sets']
            for m in e['secondaryMuscles'] or []:
                if m in vol: vol[m] += it['sets'] * .5
    print(f'{label:28}' + ''.join(f'{vol[m]:8.1f}' for m in MUS), [len(i) for _, i in days], [sum(x['sets'] for x in i) for _, i in days])

prog = {
  'key': PREFIX, 'title': 'Hypertrophy PPL', 'tag': 'Nippard-inspired · 6 days/week',
  'credit': 'Inspired by Jeff Nippard\'s three-phase push/pull/legs approach (base, max effort, high volume, deload). Exercise selection and programming are original to Lift log; not affiliated with or endorsed by Jeff Nippard.',
  'blurb': 'A 13-week push/pull/legs plan in four phases: a 6-week base, 4 weeks of low-volume max effort, 2 weeks of high-volume pump work, then a deload. Every muscle is trained twice a week, with stretch-focused exercises and a target effort (RPE) and rest time on every set.',
  'phases': [p[0] for p in PHASES], 'routines': routines,
}
open(out_js, 'w', encoding='utf-8').write('// Built-in programs. Generated by tools/build_programs.py: edit the scripts in tools/, not this file.\nwindow.PROGRAMS = ' + json.dumps([prog], ensure_ascii=False, indent=1) + ';\n')
print('routines', len(routines))
