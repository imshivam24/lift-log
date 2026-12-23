"""Rebuilds the generated files.

    python tools/build.py            # rebuild programs.js from the design scripts
    python tools/build.py --data     # also re-download the exercise data into data.js first

Each program script checks every exercise against data.js and prints a volume or coverage table,
so a typo or a missing exercise stops the build instead of shipping a broken routine."""
import os, runpy, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tools = os.path.join(root, 'tools')
data, out = os.path.join(root, 'data.js'), os.path.join(root, 'programs.js')
sys.path.insert(0, tools)

if '--data' in sys.argv:
    import exercise_data
    exercise_data.build(data)

for script in ['hypertrophy_ppl.py', 'athletic_kettlebell.py']:  # the first writes programs.js, later ones add to it
    print(f'== {script}')
    sys.argv = [script, data, out]
    runpy.run_path(os.path.join(tools, script), run_name='__main__')
