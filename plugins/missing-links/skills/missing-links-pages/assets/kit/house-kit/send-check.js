// Post-publish Send check (house kit v1, 3 Dec 2026). Run AFTER every publish, before the author sees the page.
// Usage: node send-check.js <page.html> '<stored declaration JSON>'
// Get the JSON from: Artifact read of the page URL (no path). Copy what is inside <artifact-stored-declaration>.
// Why: check.js reads the page source; it cannot see what the publish actually declared. A page without
// mcp(Claude Code Remote: fire_trigger) or comments shows Send but nothing reaches Claude (Video Storyboards v1,
// Brand Intelligence Book, 2 to 3 Dec). The author 3 Dec 03:15Z: "I can't send messages from within the artefact."
const fs=require('fs');const [file,decl]=process.argv.slice(2);
if(!file||!decl){console.log('usage: node send-check.js <page.html> \'<stored declaration JSON>\'');process.exit(2)}
const html=fs.readFileSync(file,'utf8');let d;try{d=JSON.parse(decl)}catch(e){console.log('FAIL: declaration is not JSON');process.exit(1)}
const bad=[];
if(!d.comments)bad.push('comments not declared (comment to Claude is hop 1)');
if(!d.db)bad.push('db not declared (taps cannot be saved)');
if(/id="sndslot"/.test(html)&&!d.tts)bad.push('tts not declared (the page has a speaker but cannot speak in a Claude voice)');
if(!d.user)bad.push('user not declared (the page cannot remember where he was: kit/atlas-place)');
const srv=(d.mcp&&d.mcp.servers)||[];const ok=srv.some(s=>s.server==='Claude Code Remote'&&(s.tools||[]).includes('fire_trigger'));
const m=html.replace(/\/\*[\s\S]*?\*\//g,'').match(/AtlasRing\.config\(\{[^}]*\}\)/);
const hasTrig=!!m&&/trigger\s*:\s*'trig_[A-Za-z0-9]+'/.test(m[0]),classic=!!m&&!hasTrig&&/classic\s*:\s*true\b/.test(m[0]);
// classic mode (SEND.md, 4 Dec 2026): a classic claude.ai project has no scheduled task, so no trigger and no fire_trigger; the comment at the closing tap is the road
if(!classic&&!ok)bad.push('mcp Claude Code Remote fire_trigger not declared (the trigger fallback is dead)');
if(!hasTrig&&!classic)bad.push('page has neither a trigger id nor classic:true in AtlasRing.config');
if(bad.length){console.log('FAIL: Send would not reach Claude\n  '+bad.join('\n  ')+'\nFix: republish the same file with capabilities exactly as in kit/house-kit/SEND.md, then run this again.');process.exit(1)}
console.log(classic?'PASS: Send wired, classic mode (comments + db declared; taps kept, one comment at the closing tap)':'PASS: Send wired (comments + db + fire_trigger declared, trigger '+m[0].match(/trig_[A-Za-z0-9]+/)[0]+')');
