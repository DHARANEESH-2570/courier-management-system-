# generate_full_project.py
# Simple script to zip the project directory (useful if you modify files locally)
import zipfile, os
root = os.path.dirname(__file__)
out = os.path.join(root, 'courier-management-system.zip')
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for base, dirs, files in os.walk(root):
        for f in files:
            if f == os.path.basename(out): continue
            fp = os.path.join(base, f)
            arc = os.path.relpath(fp, root)
            z.write(fp, arc)
print('Wrote', out)
