import json,sys
tok=sys.argv[1] if len(sys.argv)>1 else 'MLY|TEST'
pools={m:[x[:5] for x in json.load(open(f'tools/pool_{m}.json'))] for m in ('ist','tr','world')}
t=open('tools/template.html',encoding='utf-8').read().replace('{{TOKEN}}',tok).replace('{{LOCS}}',json.dumps(pools,ensure_ascii=False,separators=(',',':')))
open('index.html','w',encoding='utf-8').write(t);print({m:len(v) for m,v in pools.items()})
