"""Original 12-week athletic kettlebell program (designed for Lift log) in 3 phases, 3 full-body days a week.
Phase 1 Foundation (wk 1-4): learn the patterns, moderate loads, 8-12 reps, RPE 7-8.
Phase 2 Strength & power (wk 5-8): heavier bells, 3-8 reps, explosive intent, longer rest.
Phase 3 Athletic conditioning (wk 9-12): density work (EMOMs, short rest, higher reps); week 12 is a deload.
Each day covers hinge, squat/lunge, push, pull, carry and core/anti-rotation.
Appends the program to programs.js (replacing an older copy)."""
import json, sys, copy

data_js, prog_js = sys.argv[1], sys.argv[2]
s = open(data_js, encoding='utf-8').read()
EX = {e['slug']: e for e in json.loads(s[s.index('['):s.rindex(']') + 1])}

def E(slug, warm, sets, reps, hi, rpe, rest, note=''):
    assert slug in EX, slug
    return {'slug': slug, 'warm': warm, 'sets': sets, 'reps': reps, 'repsHi': hi, 'rpe': rpe, 'rest': rest, 'note': note}

HALO = E('kettlebell-halo', 0, 2, 20, 30, '', 30, 'Warm-up. Slow circles, switch direction each set.')

FOUNDATION = [
  ('Day A · Hinge & press', [
    HALO,
    E('kettlebell-sumo-deadlift', 1, 3, 10, 12, '7', 75, 'Learn the hinge: hips back, flat back, stand tall.'),
    E('kettlebell-swing', 0, 3, 10, None, '7', 60, 'Snap the hips; arms are just hooks. Stop each set while it still looks crisp.'),
    E('kettlebell-goblet-squat', 1, 3, 8, 12, '7-8', 75, 'Elbows inside the knees, sit deep.'),
    E('kettlebell-floor-press', 0, 3, 8, 12, '7-8', 75),
    E('kettlebell-single-arm-row', 0, 3, 10, 12, '7-8', 60, 'Per side.'),
    E('kettlebell-suitcase-carry', 0, 3, 30, None, '', 60, 'Seconds per side. Stay perfectly upright.'),
  ]),
  ('Day B · Get-up & lunge', [
    HALO,
    E('kettlebell-turkish-get-up', 0, 3, 1, 2, '7', 60, 'Per side. Light bell, learn every step slowly.'),
    E('kettlebell-romanian-deadlift', 1, 3, 10, 12, '7-8', 75),
    E('kettlebell-walking-lunges', 0, 3, 8, 10, '7-8', 75, 'Per leg.'),
    E('two-arm-kettlebell-military-press', 1, 3, 8, 10, '7-8', 75),
    E('kettlebell-gorilla-row', 0, 3, 8, 10, '7-8', 60, 'Per side.'),
    E('kettlebell-hip-thrust', 0, 3, 12, 15, '8', 60),
    E('kettlebell-farmers-carry', 0, 2, 30, 40, '', 60, 'Seconds.'),
  ]),
  ('Day C · Swing & stability', [
    HALO,
    E('kettlebell-swing', 0, 5, 10, None, '7-8', 60),
    E('kettlebell-assisted-bulgarian-split-squat', 0, 3, 8, 10, '7-8', 75, 'Per leg.'),
    E('kettlebell-seated-overhead-press', 0, 3, 8, 10, '7-8', 75),
    E('kettlebell-row', 0, 3, 10, 12, '7-8', 60),
    E('kettlebell-windmill', 0, 2, 5, None, '7', 45, 'Per side. Light bell, eyes on it.'),
    E('kettlebell-farmers-carry', 0, 3, 40, None, '', 60, 'Seconds.'),
  ]),
]

POWER = [
  ('Day A · Hinge & press', [
    HALO,
    E('kettlebell-swing', 1, 6, 8, None, '8', 75, 'Heavier bell. Every rep explosive; stop when speed drops.'),
    E('double-kettlebell-clean-and-press', 1, 5, 3, 5, '8-9', 150, 'Two bells. Clean, brace, press. Quality over reps.'),
    E('kettlebell-goblet-squat', 1, 4, 6, 8, '8-9', 120, 'Heaviest bell you can hold well.'),
    E('kettlebell-renegade-rows', 0, 4, 5, 6, '8-9', 90, 'Per side. Wide feet, hips square.'),
    E('kettlebell-farmers-carry', 0, 4, 30, 40, '', 90, 'Seconds. Heavy bells.'),
  ]),
  ('Day B · Get-up & lunge', [
    HALO,
    E('kettlebell-turkish-get-up', 1, 4, 1, 2, '8', 90, 'Per side. Heavier than phase 1, same control.'),
    E('single-leg-kettlebell-romanian-deadlift-deficit', 0, 4, 6, 8, '8-9', 90, 'Per leg. Balance and hamstrings.'),
    E('kettlebell-push-press', 1, 5, 3, 5, '8-9', 120, 'Per side. Quick dip, drive with the legs.'),
    E('kettlebell-assisted-bulgarian-split-squat', 0, 3, 6, 8, '8-9', 90, 'Per leg, heavier bell.'),
    E('kettlebell-gorilla-row', 0, 4, 6, 8, '8-9', 90, 'Per side.'),
    E('kettlebell-suitcase-carry', 0, 3, 30, 40, '', 75, 'Seconds per side.'),
  ]),
  ('Day C · Swing & stability', [
    HALO,
    E('kettlebell-swing', 0, 10, 5, None, '8-9', 45, 'Power sets: 5 heavy, fast swings, 45 s rest. Ten rounds.'),
    E('kettlebell-thruster', 1, 4, 5, 6, '8-9', 120),
    E('plyometric-kettlebell-push-up', 0, 4, 5, None, '8', 90, 'Max height each rep.'),
    E('kettlebell-sumo-deadlift', 1, 4, 6, 8, '8-9', 120, 'Heaviest bell, slow lowering.'),
    E('kettlebell-windmill', 0, 3, 3, 5, '8', 60, 'Per side.'),
    E('kettlebell-row-single', 0, 3, 6, 8, '8-9', 75, 'Per side. Heavy, pause at the top.'),
    E('kettlebell-hip-thrust', 0, 3, 8, 10, '8-9', 75, '2 s squeeze at the top.'),
    E('kettlebell-suitcase-carry', 0, 2, 30, 40, '', 60, 'Seconds per side.'),
  ]),
]

COND = [
  ('Day A · Hinge & press', [
    HALO,
    E('kettlebell-swing', 0, 10, 15, None, '8', 45, 'EMOM: 15 swings at the start of every minute for 10 minutes.'),
    E('kettlebell-thruster', 0, 4, 10, None, '8-9', 60),
    E('kettlebell-renegade-rows', 0, 3, 8, 10, '8-9', 45, 'Per side.'),
    E('kettlebell-walking-lunges', 0, 3, 12, None, '8-9', 45, 'Per leg.'),
    E('kettlebell-farmers-carry', 0, 3, 45, 60, '', 45, 'Seconds.'),
  ]),
  ('Day B · Get-up & lunge', [
    HALO,
    E('kettlebell-turkish-get-up', 0, 3, 2, None, '7', 45, 'Per side. Moderate bell, smooth and continuous.'),
    E('double-kettlebell-clean-and-press', 0, 5, 6, 8, '8-9', 60, 'Moderate bells, steady pace, short rest.'),
    E('kettlebell-goblet-squat', 0, 4, 15, 20, '8-9', 45),
    E('kettlebell-single-arm-row', 0, 3, 12, 15, '8-9', 30, 'Per side.'),
    E('plyometric-kettlebell-push-up', 0, 3, 8, 10, '8-9', 45),
    E('kettlebell-suitcase-carry', 0, 3, 45, None, '', 30, 'Seconds per side.'),
  ]),
  ('Day C · Swing & stability', [
    HALO,
    E('kettlebell-swing', 0, 5, 20, None, '8-9', 45, '5 rounds of 20 hard swings.'),
    E('kettlebell-push-press', 0, 4, 8, 10, '8-9', 45, 'Per side.'),
    E('kettlebell-sumo-deadlift', 0, 4, 15, None, '8', 45),
    E('kettlebell-gorilla-row', 0, 3, 12, None, '8-9', 45, 'Per side.'),
    E('kettlebell-hip-thrust', 0, 3, 15, 20, '9', 30),
    E('kettlebell-windmill', 0, 2, 5, None, '7', 30, 'Per side.'),
    E('kettlebell-farmers-carry', 0, 2, 60, None, '', 60, 'Seconds. Finisher.'),
  ]),
]

PREFIX = 'Athletic KB'
WARM = 'First: 3-5 min jump rope or brisk walk, then hip circles and arm swings.'
PHASES = [
  ('1 Foundation · weeks 1-4', FOUNDATION, 'Foundation phase: learn each movement with a moderate bell, finishing sets with 2-3 good reps left. Add reps week to week.'),
  ('2 Strength & power · weeks 5-8', POWER, 'Strength & power phase: heavier bells, fewer reps, every rep fast and crisp. Rest fully between sets.'),
  ('3 Conditioning · weeks 9-12', COND, 'Conditioning phase: lighter bells, more reps, short rest. Week 12 is a deload: half the sets, easy pace.'),
]
routines = []
for label, days, note in PHASES:
    for name, items in days:
        items = copy.deepcopy(items)
        items[0]['note'] = (note + ' ' + WARM + ' ' + items[0]['note']).strip()
        routines.append({'name': name, 'program': f'{PREFIX} · {label}', 'items': items})

# coverage check: movement patterns per day
for label, days, _ in PHASES:
    print(label)
    for name, items in days:
        pats = sorted({p for it in items for p in EX[it['slug']]['movementPattern']})
        print(f'   {name:26} ex={len(items)} sets={sum(i["sets"] for i in items):2}  {", ".join(pats)}')

prog = {
  'key': PREFIX, 'title': 'Athletic kettlebell', 'tag': 'Athletic build · kettlebells · 3 days/week',
  'blurb': 'A 12-week kettlebell plan in three phases: learn the movements, build strength and power with heavier bells, then turn it into conditioning with EMOMs and short rest. Every day mixes an explosive hinge, a leg exercise, a press and a row, and finishes with loaded carries or core work.',
  'phases': [p[0] for p in PHASES], 'routines': routines,
}
src = open(prog_js, encoding='utf-8').read()
progs = json.loads(src[src.index('['):src.rindex(']') + 1])
progs = [p for p in progs if p['key'] != PREFIX] + [prog]
open(prog_js, 'w', encoding='utf-8').write('// Built-in programs. Generated by tools/build_programs.py: edit the scripts in tools/, not this file.\nwindow.PROGRAMS = ' + json.dumps(progs, ensure_ascii=False, indent=1) + ';\n')
print('programs:', [p['key'] for p in progs], 'kb routines', len(routines))
