// said-check.js: does what we SAY match what we SHOW? Run before posting an update about a page.
// The author, 3 Dec 2026 04:14Z: "it really needs a very very tight loop on 'you said this' and 'you showed this'.
// Does the thing that you said tie directly to the thing that you showed?"
// Usage: node said-check.js <page.html> "<the exact message you are about to post>"
// PASS needs: the message names the page by its <title> (the name on the card he taps),
// and, when the page has news:{...say...}, the message uses those same words, so he opens on the thing you described.
const fs=require('fs');const [f,msg]=process.argv.slice(2);
if(!f||msg===undefined){console.log('usage: node said-check.js <page.html> "<message>"');process.exit(2)}
const h=fs.readFileSync(f,'utf8');const fails=[];
const norm=t=>t.toLowerCase().replace(/[‘’“”"']/g,'').replace(/\s+/g,' ').trim();
const title=(h.match(/<title>([^<]*)<\/title>/i)||[])[1];
if(!title)fails.push('page has no <title>');
else if(!norm(msg).includes(norm(title)))fails.push('message does not name the page as its card shows it: "'+title.trim()+'"');
const m=h.match(/AtlasPlace\.init\(\{[\s\S]{0,400}?news\s*:\s*(null|\{[^}]*\})/);
if(m&&m[1]!=='null'){const say=(m[1].match(/say\s*:\s*(['"`])(.*?)\1/)||[])[2];
  if(!say)fails.push('news has no say: words');
  else if(!norm(msg).includes(norm(say)))fails.push('message does not use the page\'s what-is-new words: "'+say+'" (the page opens there, so the message must describe the same thing)');}
else if(/\b(new|added|now live|is live|ready)\b/i.test(msg)&&(!m||m[1]==='null'))fails.push('message says something is new or ready, but the page has news:null, so it will not open on it');
if(fails.length){console.log('SAID-CHECK FAIL\n- '+fails.join('\n- '));process.exit(1)}
console.log('SAID-CHECK PASS: message names "'+title.trim()+'"'+(m&&m[1]!=='null'?' and its what-is-new':''));
