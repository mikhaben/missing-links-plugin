# Page-level choice (the author 7 Dec 15:21: "make in light mode, hard to see in dark mode on my desktop";
# 15:23 "where?": still dark in the desktop app, which sets data-theme="dark" on the page from its own theme).
# Light tokens win with !important whatever data-theme says, and the attribute is held at light.
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
L=('--paper:#f3ecdc;--card:#fbf6ea;--ink:#1f2a44;--ink2:#5b6478;--rule:#d9cfb8;--wash:#e7dcc3;--seal:#c2412d;--seal-soft:#f1d6cc;'
   '--ok:#3f6b4a;--gold:#a7741a;--on-ink:#fbf6ea;--c0:#b9791b;--c1:#2f6fb5;--c2:#7b4bb3;--c3:#1f8a80;--c4:#cf6f22;--c5:#4b57c2;--c6:#3a8a46;--ce:#8a4f9e')
css=':root,:root[data-theme],:root[data-theme="dark"]{'+';'.join(d+' !important' for d in L.split(';'))+';color-scheme:light !important}'
tag=('<meta name="color-scheme" content="light">\n<style id="force-light">'+css+'</style>\n'
     '<script id="force-light-js">(function(){var d=document.documentElement;function f(){if(d.getAttribute("data-theme")!=="light")d.setAttribute("data-theme","light");d.style.colorScheme="light"}f();'
     'try{new MutationObserver(f).observe(d,{attributes:true,attributeFilter:["data-theme"]})}catch(e){}})()</script>')
import re
s=re.sub(r'\n<meta name="color-scheme" content="light">\n<script>document\.documentElement\.setAttribute\("data-theme","light"\);document\.documentElement\.style\.colorScheme="light"</script>','',s)
if 'id="force-light"' not in s:
    i=s.index('</title>')+len('</title>'); s=s[:i]+'\n'+tag+s[i:]
open(p,'w',encoding='utf-8').write(s); print('light forced', s.count('force-light'))
