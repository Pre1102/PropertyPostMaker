import codecs

try:
    with codecs.open('build.log', 'r', encoding='utf-16') as f:
        content = f.read()
except Exception:
    with codecs.open('build.log', 'r', encoding='utf-8') as f:
        content = f.read()

cleaned = []
for line in content.split('\n'):
    if 'error TS' in line or 'src/' in line or 'Found' in line:
        cleaned.append(line.strip())

with open('errors_cleaned.txt', 'w', encoding='utf-8') as f_out:
    f_out.write('\n'.join(cleaned))
print("Errors extracted successfully!")
