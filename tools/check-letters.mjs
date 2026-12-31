// Checks that each day's story uses only the signs taught up to that day. Run from the project root: node tools/check-letters.mjs
import{readFileSync}from'node:fs';
const add=['ा','','','ि','ी','ु','ू','ृ','े','ै','ो','ौ','ंँ','्ड़ढ़\u093c','ः-'];
const ok=new Set('अआइईउऊऋएऐओऔ।“”!,? '+Array.from({length:37},(_,i)=>String.fromCharCode(0x915+i)).join(''));let bad=0;
for(const e of JSON.parse(readFileSync('stories/index.json','utf8'))){for(const c of add[e.day-1])ok.add(c);
 const s=JSON.parse(readFileSync(e.file,'utf8'));
 for(const t of [s.title,...s.pictureWords.map(w=>w.word),...s.scenes.flatMap(c=>c.sentences.map(x=>x.text))])for(const c of t)if(!ok.has(c)){bad++;console.log(`Day ${e.day}: "${c}" is not taught yet, in: ${t}`)}}
console.log(bad?`${bad} problems`:'All stories use only the signs taught so far.');process.exit(bad?1:0);
