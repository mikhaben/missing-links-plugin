# Assemble a storyboard content.js (pure JSON module) from settings + slides.raw.js + article.raw.html
# python3 -I make_content.py <old content.js> <slides.raw.js> <article.raw.html> <out content.js> '<json of fields to set>'
import json,re,sys
old,sl,ar,out,upd=sys.argv[1:6]
c=open(old,encoding='utf-8').read()
m=re.match(r'\s*module\.exports\s*=\s*',c);d=json.loads(c[m.end():].rstrip().rstrip(';'))
d.update(json.loads(upd))
d['slides']=open(sl,encoding='utf-8').read()
d['article']=open(ar,encoding='utf-8').read()
open(out,'w',encoding='utf-8').write('module.exports='+json.dumps(d,ensure_ascii=False,indent=1)+';\n')
print('wrote',out,{k:(v if k not in('slides','article') else len(v)) for k,v in d.items()})
