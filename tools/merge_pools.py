"""Merge the browser-collected pools with the original hand-seeded pools.
usage: python3 merge_pools.py neresi_pools.json
Writes pool_ist.json, pool_tr.json, pool_world.json (old versions kept as *_v1.json)."""
import json, math, re, sys, os

new = json.load(open(sys.argv[1], encoding='utf-8'))

def km(a, b, c, d):
    t = math.pi / 180
    h = math.sin((c - a) * t / 2) ** 2 + math.cos(a * t) * math.cos(c * t) * math.sin((d - b) * t / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))

def clean_semt(s):
    s = (s or '').strip()
    s = re.sub(r'\s+(Mahallesi|Mahalesi|Mah\.?|Mh\.?|Köyü|Beldesi)$', '', s, flags=re.I)
    return s

COUNTRY = {'United States of America': 'United States', 'Republic of Serbia': 'Serbia',
           'Republic of the Congo': 'Congo', 'Democratic Republic of the Congo': 'DR Congo',
           'United Republic of Tanzania': 'Tanzania', 'The Bahamas': 'Bahamas',
           'Czech Republic': 'Czechia', 'Macedonia': 'North Macedonia', 'Swaziland': 'Eswatini'}

out = {}
for m, sep in (('ist', 0.4), ('tr', 3), ('world', 2)):
    old = json.load(open(f'pool_{m}.json', encoding='utf-8'))
    if not os.path.exists(f'pool_{m}_v1.json'):
        json.dump(old, open(f'pool_{m}_v1.json', 'w', encoding='utf-8'), ensure_ascii=False)
    else:
        old = json.load(open(f'pool_{m}_v1.json', encoding='utf-8'))
    merged = list(old)
    ids = {e[0] for e in merged}
    skipped = 0
    for e in new.get(m, []):
        e = list(e)
        if e[0] in ids:
            continue
        if m == 'ist':
            e[3] = clean_semt(e[3]); e[4] = (e[4] or '').strip()
            if not e[3] or not e[4]:
                skipped += 1; continue
            if e[3] == e[4]:
                e[3] = e[4] + ' merkez' if False else e[3]
        if m == 'world':
            e[4] = COUNTRY.get(e[4], e[4])
        near = [p for p in merged if abs(p[1] - e[1]) < 0.1 and abs(p[2] - e[2]) < 0.1]
        if any(km(p[1], p[2], e[1], e[2]) < sep for p in near):
            continue
        merged.append(e); ids.add(e[0])
    out[m] = merged
    json.dump(merged, open(f'pool_{m}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(m, 'old', len(old), 'new', len(merged), 'unlabeled skipped', skipped,
          'places', len({(e[3], e[4]) for e in merged}), 'groups', len({e[4] for e in merged}))
