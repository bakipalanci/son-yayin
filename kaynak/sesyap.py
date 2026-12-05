"""ses/*.json (her biri [[metin,[mp3_b64,sn]]]) dosyalarından ses.js üretir."""
import json,glob
E=[x for f in sorted(glob.glob('ses/*.json')) for x in json.load(open(f))]
open('ses.js','w').write('/* doğal konuşmaların kayıtlı sesleri (Google AI Studio) */\n(function(){for(const [t,v] of '+json.dumps(E,ensure_ascii=False,separators=(',',':'))+')AMAP[nk(t)]=v})();\n')
