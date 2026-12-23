"""Rebuilds programs.js from the program design scripts.

    python tools/build_programs.py

Each script checks every exercise slug against data.js and prints a coverage/volume table,
so a typo or a missing exercise fails the build instead of shipping a broken routine."""
import os, runpy, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data, out = os.path.join(root, 'data.js'), os.path.join(root, 'programs.js')
for script in ['hypertrophy_ppl.py', 'athletic_kettlebell.py']:  # first one writes programs.js, later ones add to it
    print(f'== {script}')
    sys.argv = [script, data, out]
    runpy.run_path(os.path.join(root, 'tools', script), run_name='__main__')
