// All artwork for the game, drawn as SVG in code. No outside images, so nothing here needs a licence.
// Every character and object is wrapped in <g data-name="...">, which is the group to animate.
// Characters stand with their feet at 0,0 and are about 210 units tall. Scenes are 800 x 400.
// Pose options for people and animals: l and r = arm angle (0 down, 90 out, 170 up), k = 1 for running or jumping legs,
// m = mood ('happy', 'sad', 'scared', 'sing', 'shut' or '').
// The elephant's trunk hangs down. up = 1 curls it up, 'pot' dips it into something on its left, 'high' stretches it up to the right.
const named=(name,f)=>{const w=g=>`<g data-name="${name}">${g.replace(/^<g data-name="[^"]*">/,'<g>')}</g>`;return typeof f=='function'?(...x)=>w(f(...x)):w(f)};
// ---- drawing helpers: characters stand with their feet at 0,0 and are about 210 tall ----
const at=(x,y,s,g,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${g}</g>`;
const el=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const pa=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const re=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const K='#2b1a12';
const eyes=(y,dx,m,r=6)=>m=='sing'||m=='shut'?ln(`M${-dx-7} ${y}q7 -9 14 0M${dx-7} ${y}q7 -9 14 0`,K,4)
 :[-dx,dx].map(x=>el(x,y,r,r+1.5,K)+el(x+2,y-3,2,2,'#fff')).join('')+(m=='sad'?ln(`M${-dx-8} ${y-13}l13 -6M${dx+8} ${y-13}l-13 -6`,K,3.5):'')+(m=='scared'?ln(`M${-dx-7} ${y-18}q7 -6 14 -2M${dx+7} ${y-18}q-7 -6 -14 -2`,K,3.5):'');
const mouth=(y,m)=>m=='sad'?ln(`M-10 ${y+5}q10 -11 20 0`,K,4):m=='sing'?el(0,y+3,10,12,'#7c1f2a')+el(0,y+9,6,5,'#f2777a'):m=='scared'?el(0,y+3,8,6,'#7c1f2a'):m=='happy'?pa(`M-13 ${y-3}h26q-3 16 -13 16t-13 -16z`,'#7c1f2a'):ln(`M-11 ${y-1}q11 11 22 0`,K,4);
// arm: 0 hangs down, 90 straight out, 170 up
const arm=(sx,y,a,c,h,len=52,w=16)=>{const r=a*Math.PI/180,s=Math.sign(sx),X=sx+s*Math.sin(r)*len,Y=y+Math.cos(r)*len;return ln(`M${sx} ${y}L${X} ${Y}`,c,w)+el(X,Y,w*.55,w*.55,h||c)};
const legs=(c,shoe,k)=>k?ln('M-15 -32L-34 -8M15 -32L38 -20',c,17)+el(-39,-5,14,8,shoe)+el(44,-18,13,8,shoe):ln('M-17 -34V-8M17 -34V-8',c,17)+el(-20,-5,15,8,shoe)+el(20,-5,15,8,shoe);
let uma=(o={})=>{const {l=20,r=20,m='happy',k=0}=o,S='#b9744a',H='#2a1712';return `
${ln('M-34 -160Q-62 -140 -56 -108M34 -160Q62 -140 56 -108',H,15)}${el(-56,-104,11,8,'#e3342f')}${el(56,-104,11,8,'#e3342f')}
${legs(S,'#e3342f',k)}${pa('M-22 -118h44l26 84q-48 14 -96 0z','#7b3fb5')}${ln('M-44 -42q44 13 88 0','#ffd23e',6)}${[[-14,-78],[14,-78],[0,-58],[-26,-56],[26,-56]].map(p=>el(...p,4,4,'#ffd23e')).join('')}
${arm(-20,-108,l,S)}${arm(20,-108,r,S)}${pa('M-28 -118q28 -10 56 0l2 18h-60z','#7b3fb5')}
${el(0,-163,43,42,H)}${el(-39,-156,7,9,S)}${el(39,-156,7,9,S)}${el(0,-155,37,36,S)}${pa('M-38 -160Q-34 -200 0 -201Q34 -200 38 -160Q26 -184 0 -188Q-26 -184 -38 -160z',H)}${ln('M0 -200V-187','#b9744a',2)}
${el(0,-176,3.5,3.5,'#e3342f')}${eyes(-156,15,m)}${el(-24,-143,7,4.5,'#e08a68')}${el(24,-143,7,4.5,'#e08a68')}${mouth(-137,m)}`};
uma=named('uma',uma);
let papa=(o={})=>{const {l=25,r=70}=o,S='#a9663f',H='#2a1712';return `${ln('M-18 -50V-8M18 -50V-8','#f4efe6',24)}${el(-22,-5,18,8,'#7a4a2a')}${el(22,-5,18,8,'#7a4a2a')}
${pa('M-34 -142q34 -12 68 0l12 104h-92z','#2f8f83')}${ln('M0 -146v34','#fff',4)}${arm(-34,-130,l,'#2f8f83',S,62,20)}${arm(34,-130,r,'#2f8f83',S,62,20)}
${el(-37,-182,7,9,S)}${el(37,-182,7,9,S)}${el(0,-182,36,38,S)}${pa('M-38 -186Q-40 -226 0 -226Q40 -226 38 -186Q28 -206 0 -206Q-28 -206 -38 -186z',H)}${eyes(-184,14,'')}${pa('M-20 -166q10 -12 20 -4q10 -8 20 4q-10 5 -20 0q-10 5 -20 0z',H)}${ln('M-9 -157q9 8 18 0',K,3.5)}`};
papa=named('papa',papa);
const beast=(o,c,belly,hoof,tail,head)=>{const {l=25,r=25,m='happy',k=0}=o;return `${tail}${legs(c,hoof,k)}${el(0,-72,44,52,c)}${el(0,-64,28,36,belly)}${arm(-34,-98,l,c,hoof)}${arm(34,-98,r,c,hoof)}${head(m)}`};
let donkey=(o={})=>beast(o,'#8d93a6','#d5d8e2','#4b4f60',ln('M38 -50Q70 -50 66 -80','#8d93a6',8)+el(66,-84,8,11,'#4b4f60'),m=>`
${pa('M-22 -180Q-50 -250 -30 -256Q-8 -246 -6 -184z','#8d93a6')}${pa('M22 -180Q50 -250 30 -256Q8 -246 6 -184z','#8d93a6')}${pa('M-20 -190Q-36 -236 -28 -242Q-16 -232 -12 -190z','#f0b7b5')}${pa('M20 -190Q36 -236 28 -242Q16 -232 12 -190z','#f0b7b5')}
${el(0,-158,38,40,'#8d93a6')}${pa('M-13 -194Q0 -218 13 -194L6 -174Q0 -168 -6 -174z','#4b4f60')}${el(0,-134,30,23,'#e8eaf0')}${el(-10,-143,3,4,'#4b4f60')}${el(10,-143,3,4,'#4b4f60')}${eyes(-166,17,m)}${mouth(-130,m)}`);
donkey=named('donkey',donkey);
let goat=(o={})=>beast(o,'#c98a52','#f4dfc2','#5b3a22',el(44,-76,12,8,'#c98a52'),m=>`
${ln('M-14 -188Q-22 -222 -42 -222M14 -188Q22 -222 42 -222','#6d5a49',11)}${pa('M-32 -176Q-72 -172 -66 -146Q-46 -146 -32 -160z','#a56a38')}${pa('M32 -176Q72 -172 66 -146Q46 -146 32 -160z','#a56a38')}
${pa('M-12 -122L0 -92L12 -122z','#f4dfc2')}${el(0,-156,36,39,'#c98a52')}${pa('M-9 -194h18l-5 44h-8z','#f4dfc2')}${el(0,-134,24,18,'#f4dfc2')}${el(-7,-142,2.6,3.4,K)}${el(7,-142,2.6,3.4,K)}${eyes(-164,18,m)}${mouth(-131,m)}`);
goat=named('goat',goat);
let cow=(o={})=>beast(o,'#fbf7f0','#f7d9cf','#5a4038',ln('M38 -50Q68 -44 66 -78','#efe6da',7)+el(66,-82,8,11,'#5a4038')+el(-26,-46,0,0,'#5a4038'),m=>`${pa('M-42 -88q16 -14 22 4q-4 22 -22 18z','#8a5a44')}${pa('M42 -66q-14 -10 -20 6q2 18 16 14z','#8a5a44')}
${pa('M-22 -190Q-44 -198 -38 -222Q-22 -214 -10 -194zM22 -190Q44 -198 38 -222Q22 -214 10 -194z','#d9b26a')}${pa('M-32 -176Q-70 -184 -68 -160Q-48 -148 -32 -162zM32 -176Q70 -184 68 -160Q48 -148 32 -162z','#f0e3d5')}
${el(0,-158,38,40,'#fbf7f0')}${pa('M4 -197Q40 -192 38 -160Q24 -144 10 -158Q0 -176 4 -197z','#8a5a44')}${el(0,-134,32,21,'#f5b5ac')}${el(-11,-142,3,4,'#a5554c')}${el(11,-142,3,4,'#a5554c')}${eyes(-166,17,m).replace(/#2b1a12/g,'#1c100b')}${mouth(-131,m)}`);
cow=named('cow',cow);
let tiger=(o={})=>beast(o,'#f58a1f','#fff1d9','#fff1d9',ln('M36 -44Q84 -40 74 -92','#f58a1f',13)+ln('M69 -58l12 -5M71 -74l13 0',K,6)+el(74,-94,8,9,K),m=>`
${ln('M-43 -84h14M-43 -68h12M-41 -52h12M43 -84h-14M43 -68h-12M41 -52h-12',K,6)}${el(-32,-192,15,15,'#f58a1f')}${el(32,-192,15,15,'#f58a1f')}${el(-32,-192,8,8,K)}${el(32,-192,8,8,K)}
${el(0,-158,46,42,'#f58a1f')}${el(0,-138,28,20,'#fff1d9')}${el(-18,-170,12,12,'#fff1d9')}${el(18,-170,12,12,'#fff1d9')}${ln('M0 -196v12M-13 -194l3 11M13 -194l-3 11M-44 -160h13M-43 -146h12M44 -160h-13M43 -146h-12',K,6)}
${eyes(-168,18,m)}${pa('M-8 -152h16l-8 9z','#d6576a')}${mouth(-134,m)}${pa('M-24 -194l-5 -30l15 13l14 -19l14 19l15 -13l-5 30z','#ffd23e')}${el(0,-205,4,4,'#e3342f')}`);
tiger=named('tiger',tiger);
// ---- things ----
let mango=(s=1)=>`<g transform="scale(${s})">${pa('M0 -20Q24 -22 24 2Q22 28 -4 28Q-26 26 -22 2Q-18 -16 0 -20z','#ffab1a')}${pa('M0 -20Q24 -22 24 2Q23 14 16 21Q14 -4 0 -20z','#f2662b')}${ln('M0 -20v-10','#6b4425',4)}${pa('M0 -27q12 -14 24 -6q-10 12 -24 6z','#3d9440')}</g>`;
mango=named('mango',mango);
let cloud=(c)=>[[-60,0,48,34],[60,2,50,34],[0,-20,58,50],[-20,12,80,30],[30,14,70,28]].map(e=>el(...e,c)).join('');
cloud=named('cloud',cloud);
let brolly=`${ln('M0 -120V50q0 14 14 14t14 -14','#6b4425',7)}${pa('M-150 -60Q-140 -170 0 -178Q140 -170 150 -60Q125 -82 100 -60Q75 -82 50 -60Q25 -82 0 -60Q-25 -82 -50 -60Q-75 -82 -100 -60Q-125 -82 -150 -60z','#e3342f')}${pa('M-50 -60Q-46 -150 0 -178Q46 -150 50 -60Q25 -82 0 -60Q-25 -82 -50 -60z','#ff6a5c')}${ln('M0 -178v-14','#6b4425',7)}`;
brolly=named('umbrella',brolly);
let house=`${re(-90,-120,180,120,'#ffe3b0')}${pa('M-112 -116L0 -200L112 -116z','#d9482b')}${re(-22,-74,44,74,'#2f8f83',4)}${el(12,-36,4,4,'#ffd23e')}${re(-74,-88,36,36,'#8fd3ea',4)}${re(38,-88,36,36,'#8fd3ea',4)}${ln('M-56 -88v36M-74 -70h36M56 -88v36M38 -70h36','#fff',4)}`;
house=named('house',house);
let baja=`${re(-60,-62,120,62,'#9c4a24',6)}${re(-52,-54,104,18,'#ffd23e',3)}${re(-54,-30,108,22,'#fff',2)}${[-42,-28,-14,0,14,28,42].map(x=>re(x-1,-30,2,22,'#999')).join('')}${[-35,-21,7,21,35].map(x=>re(x-3.5,-30,7,13,K)).join('')}`;
baja=named('harmonium',baja);
let tree=(c='#3d9440',d='#2f7a35',lean=0)=>`${pa(`M-20 0Q-10 -70 ${-14+lean*.3} -150h28Q12 -70 24 0z`,'#7a4a2a')}${[[-60,-180,62,48],[60,-180,62,48],[0,-225,75,58],[0,-170,80,45]].map(e=>el(e[0]+lean,...e.slice(1),d)).join('')}${[[-50,-192,44,32],[48,-196,44,30],[0,-238,52,38]].map(e=>el(e[0]+lean,...e.slice(1),c)).join('')}`;
tree=named('tree',tree);
let note=(x,y,c)=>at(x,y,1,ln('M0 0V-34L22 -40V-6',c,5)+el(-6,1,8,6,c)+el(16,-5,8,6,c));
note=named('note',note);
let leaf=(x,y,r,c='#3d9440')=>`<g transform="translate(${x} ${y}) rotate(${r})">${pa('M-13 0Q0 -11 13 0Q0 11 -13 0z',c)}</g>`;
leaf=named('leaf',leaf);
let sun=(x,y)=>[...Array(12)].map((_,i)=>`<g transform="translate(${x} ${y}) rotate(${i*30})">${ln('M0 -48v-14','#ffd23e',7)}</g>`).join('')+el(x,y,38,38,'#ffd23e');
sun=named('sun',sun);
const ground=(sky,far,near)=>re(0,0,800,400,sky)+pa('M0 290Q180 210 400 270T800 240V400H0z',far)+pa('M0 335Q220 300 430 328T800 318V400H0z',near);
let day=ground('#bfe8f7','#a5d86e','#6cbf4b'), wet=ground('#8fb0c4','#7fb089','#4f9a5c'), jungle=ground('#d6f0b8','#8ccb73','#4fa04a');
day=named('day',day);
wet=named('wet',wet);
jungle=named('jungle',jungle);
let flowers=(l)=>l.map(([x,y,c])=>[0,72,144,216,288].map(a=>el(x+6*Math.cos(a*Math.PI/180),y+6*Math.sin(a*Math.PI/180),4.5,4.5,c)).join('')+el(x,y,3.5,3.5,'#ffd23e')).join('');
flowers=named('flowers',flowers);
let rain=[...Array(54)].map((_,i)=>{const x=(i*97)%800,y=(i*61)%340;return ln(`M${x} ${y}l-7 24`,'#dff3ff',4,'opacity=".85"')}).join('');
rain=named('rain',rain);
let puddle=(x,y,w)=>el(x,y,w,9,'#a9d5ea')+el(x-w*.2,y-2,w*.4,3,'#e4f5fc');
puddle=named('puddle',puddle);
const wood=at(80,325,1.05,tree())+at(735,320,1.1,tree('#57b04a','#3b8a3b'));
const big=(lean,fruit)=>at(560,350,1.45,tree('#3d9440','#2f7a35',lean))+(fruit?at(480+lean*1.4,170,.95,mango()):'');
const S={
a1:day+sun(110,85)+at(430,360,1.5,tree())+at(430,145,2,mango())+flowers([[90,360,'#fff'],[180,375,'#ff7bac'],[660,365,'#fff'],[720,350,'#ff7bac']]),
a2:day+sun(90,75)+big(0,1)+at(270,375,.95,uma({l:20,r:150}))+flowers([[80,365,'#ff7bac'],[700,372,'#fff']]),
a3:day+sun(90,75)+big(0,1)+el(385,378,46,8,'#4c9a35')+at(385,338,.68,uma({l:165,r:165,k:1}))+ln('M335 366q-10 -10 -8 -22M437 366q10 -10 8 -22','#fff',5),
a4:day+at(180,90,.9,cloud('#fff'))+big(-26,1)+at(230,378,.92,uma({l:70,r:120,m:'scared'}))+ln('M790 90H600q-34 0 -34 -26t28 -22M790 215H640M330 120H120q-28 0 -28 22t24 18M430 250H330','#fff',8)+leaf(380,90,20)+leaf(320,190,-30)+leaf(420,300,40)+leaf(120,250,10)+leaf(60,180,-40),
a5:day+sun(90,75)+big(0,0)+at(360,378,.95,uma({l:120,r:120}))+at(360,120,1.05,mango())+ln('M340 78V52M360 72V40M380 78V52','#fff',5)+leaf(300,130,30)+leaf(430,150,-20),
a6:re(0,0,800,400,'#ffe9bd')+re(0,320,800,80,'#c97b4a')+re(70,60,150,130,'#8fd3ea',8)+ln('M145 60v130M70 125h150','#fff',8)+re(600,70,120,90,'#fff',6)+at(660,125,1.2,mango())+at(480,372,1.2,papa({l:75,r:20}))+at(270,375,.98,uma({l:15,r:95}))+at(362,250,1.15,mango()),
b1:wet+at(400,110,2.3,cloud('#3c4657'))+at(170,85,1,cloud('#6f7d8f'))+at(690,80,.9,cloud('#6f7d8f'))+at(120,330,.8,tree())+at(690,335,.6,house)+at(400,382,.62,uma({m:'scared'})),
b2:wet+at(160,60,1.4,cloud('#3c4657'))+at(640,55,1.5,cloud('#3c4657'))+rain+puddle(180,365,70)+puddle(620,372,85)+at(462,262,1.05,brolly)+at(400,380,.92,uma({l:20,r:92})),
b3:wet+at(620,55,1.5,cloud('#3c4657'))+rain+puddle(420,372,60)+at(272,262,1.05,brolly)+at(210,380,.92,uma({l:20,r:92}))+at(590,380,.95,donkey({l:95,r:40})),
b4:wet+at(620,50,1.4,cloud('#3c4657'))+rain+at(202,262,1.05,brolly)+at(260,378,.82,donkey())+at(145,382,.88,uma({l:20,r:92}))+at(500,382,.9,goat({l:80,r:30}))+at(675,382,.95,cow({l:80,r:30})),
b5:wet+at(120,50,1.2,cloud('#3c4657'))+at(700,50,1.2,cloud('#3c4657'))+rain+at(400,268,1.7,brolly)+at(255,376,.82,goat({l:10,r:10}))+at(560,376,.84,cow({l:10,r:10}))+at(465,380,.84,donkey({l:10,r:10}))+at(355,385,.86,uma({l:10,r:94})),
b6:day+['#e3342f','#ff9a1f','#ffd23e','#4fb04a','#3a8fd0','#7b3fb5'].map((c,i)=>ln(`M${110+i*13} 300A${290-i*13} ${270-i*13} 0 0 1 ${690-i*13} 300`,c,14)).join('')+sun(400,150)+pa('M0 335Q220 300 430 328T800 318V400H0z','#6cbf4b')+pa('M0 290Q100 262 215 296V345H0zM600 300Q700 250 800 240V345H600z','#a5d86e')+pa('M0 335Q220 300 430 328T800 318V400H0z','#6cbf4b')+puddle(400,385,60)+at(190,378,.95,donkey({l:150,r:110,k:1}))+at(400,372,.88,uma({l:150,r:150,k:1}))+at(610,378,.95,goat({l:110,r:150,k:1})),
c1:jungle+wood+at(230,300,.8,tree('#57b04a','#3b8a3b'))+pa('M290 385Q300 330 400 328T512 385z','#9a9f98')+pa('M320 350Q340 333 400 332T450 338Q380 340 320 350z','#c3c7bf')+at(400,345,1.12,tiger({l:40,r:40}))+flowers([[150,372,'#ff7bac'],[620,372,'#fff'],[680,385,'#ff7bac']]),
c2:jungle+wood+at(400,384,1.4,tiger({l:115,r:115,m:'sing'}))+note(210,170,'#d6336c')+note(560,130,'#7b3fb5')+note(270,95,'#1f6fb2')+note(610,220,'#d6336c'),
c3:jungle+at(80,325,1.05,tree())+at(130,384,.72,tiger({l:115,r:115,m:'sing'}))+note(205,220,'#d6336c')+at(330,384,.86,cow({l:120,r:120,m:'scared',k:1}))+at(515,380,.86,goat({l:120,r:120,m:'scared',k:1}))+at(690,384,.86,donkey({l:120,r:120,m:'scared',k:1}))+[250,430,600].map(x=>ln(`M${x} 330h-26M${x+4} 350h-34`,'#fff',5)).join(''),
c4:jungle+wood+at(400,384,1.3,tiger({l:12,r:12,m:'sad'}))+pa('M432 176q-9 14 0 18q9 -4 0 -18z','#5bb8e8')+leaf(230,360,15,'#d8a031')+leaf(570,372,-20,'#d8a031'),
c5:jungle+wood+at(250,382,1,uma({l:60,r:60}))+at(250,382,1,at(0,-22,1.05,baja))+at(545,384,1.08,tiger({l:40,r:70,m:''})),
c6:jungle+wood+at(400,384,1.12,tiger({l:120,r:120,m:'sing'}))+at(230,384,.9,uma({l:60,r:60}))+at(230,384,.9,at(0,-22,1.05,baja))+at(575,380,.9,donkey({l:150,r:110,k:1}))+at(715,388,.84,cow({l:100,r:120}))+at(90,388,.84,goat({l:120,r:100}))+note(300,110,'#d6336c')+note(490,100,'#7b3fb5')+note(400,70,'#1f6fb2')};
const icon={mango:at(100,98,2.7,mango()),house:at(100,185,.85,house),wind:ln('M20 80h100q28 0 28 -25t-26 -22M20 110h140q26 0 26 24t-24 20M20 140h70','#3a8fd0',10)+leaf(60,50,20)+leaf(110,170,-20),uma:at(100,192,.85,uma()),
cloud:at(100,105,.85,cloud('#3c4657')),umbrella:at(100,135,.6,brolly),donkey:at(100,192,.7,donkey()),goat:at(100,190,.8,goat()),tiger:at(97,192,.78,tiger()),cow:at(98,190,.8,cow()),forest:at(60,185,.6,tree())+at(145,185,.6,tree('#57b04a','#3b8a3b'))+at(102,195,.55,tree()),baja:at(100,145,1.4,baja)};
// ---- more characters ----
let deer=(o={})=>beast(o,'#c68642','#fbe8cc','#5b3a22',el(42,-72,11,8,'#fff'),m=>`${ln('M-14 -190Q-20 -222 -36 -236M-22 -214l-20 -4M14 -190Q20 -222 36 -236M22 -214l20 -4','#7a5230',7)}${pa('M-30 -178Q-66 -196 -64 -168Q-46 -154 -30 -164zM30 -178Q66 -196 64 -168Q46 -154 30 -164z','#b5742f')}${el(0,-158,35,39,'#c68642')}${[[-10,-186],[10,-186],[0,-176]].map(p=>el(...p,3.5,3.5,'#fff')).join('')}${el(0,-134,23,18,'#fbe8cc')}${el(0,-143,7,5,K)}${eyes(-162,17,m)}${mouth(-129,m)}`);
deer=named('deer',deer);
let elephant=(o={})=>beast(o,'#8fa3b8','#b9c8d6','#e9eef2',ln('M40 -60q22 4 24 24','#8fa3b8',6),m=>`${el(-52,-164,34,40,'#7d92a8')}${el(52,-164,34,40,'#7d92a8')}${el(-52,-162,22,28,'#f0b7b5')}${el(52,-162,22,28,'#f0b7b5')}${el(0,-162,44,44,'#8fa3b8')}${eyes(-170,20,m)}${o.up=='pot'?ln('M0 -146Q-34 -176 -84 -146Q-124 -118 -124 -62','#8fa3b8',20):o.up=='high'?ln('M0 -146Q34 -112 62 -146Q84 -180 80 -246','#8fa3b8',20):o.up?ln('M0 -146Q4 -116 34 -118Q64 -122 62 -158','#8fa3b8',20)+ln('M8 -128l10 -6M28 -126l4 8','#7d92a8',3):ln('M0 -146Q4 -100 -4 -78Q-10 -62 -24 -66','#8fa3b8',20)+ln('M-7 -122h16M-8 -104h15','#7d92a8',3)}${pa('M-24 -138q-10 12 -18 10q4 -12 8 -18zM24 -138q10 12 18 10q-4 -12 -8 -18z','#fff')}`);
elephant=named('elephant',elephant);
let mouse=(o={})=>beast(o,'#9a8f98','#e8dfe4','#f0b7b5',ln('M34 -30Q80 -20 78 -70','#f0b7b5',5),m=>`${el(-36,-190,26,26,'#9a8f98')}${el(36,-190,26,26,'#9a8f98')}${el(-36,-190,16,16,'#f0b7b5')}${el(36,-190,16,16,'#f0b7b5')}${el(0,-156,38,36,'#9a8f98')}${eyes(-162,15,m)}${ln('M-20 -142h-28M-20 -136l-26 8M20 -142h28M20 -136l26 8','#5d545b',2.5)}${el(0,-146,6,5,'#d6576a')}${mouth(-132,m)}`);
mouse=named('mouse',mouse);
let monkey=(o={})=>beast(o,'#8a5630','#e9c49a','#e9c49a',ln('M36 -40Q86 -30 76 -80Q66 -96 58 -82','#8a5630',9),m=>`${el(-42,-160,16,16,'#e9c49a')}${el(42,-160,16,16,'#e9c49a')}${el(0,-160,40,40,'#8a5630')}${el(-13,-164,16,18,'#e9c49a')}${el(13,-164,16,18,'#e9c49a')}${el(0,-140,28,20,'#e9c49a')}${eyes(-164,13,m)}${el(-4,-148,2,2.5,K)}${el(4,-148,2,2.5,K)}${mouth(-134,m)}`);
monkey=named('monkey',monkey);
let cat=(o={},c='#f0a04b',b='#fff3e0')=>beast(o,c,b,b,ln('M36 -40Q84 -40 72 -100',c,12),m=>`${pa('M-40 -168L-38 -212L-8 -190zM40 -168L38 -212L8 -190z',c)}${pa('M-32 -178L-32 -198L-16 -188zM32 -178L32 -198L16 -188z','#f0b7b5')}${el(0,-158,42,38,c)}${ln('M0 -194v12M-12 -192l2 10M12 -192l-2 10','#b86a22',5)}${el(0,-140,24,16,b)}${eyes(-162,17,m)}${pa('M-6 -150h12l-6 7z','#d6576a')}${ln('M-24 -142h-28M-24 -136l-26 7M24 -142h28M24 -136l26 7','#8a5a3a',2.5)}${mouth(-134,m)}`);
cat=named('cat',cat);
const hue=(g,a)=>Object.entries(a).reduce((s,[k,v])=>s.split(k).join(v),g);
let amrita=(o)=>hue(uma(o),{'#7b3fb5':'#1f9e8f','#e3342f':'#ff8a1f','#ffd23e':'#fff'});
amrita=named('amrita',amrita);
let bull=(o)=>hue(cow(o),{'#fbf7f0':'#a9744f','#8a5a44':'#7c4e30','#f7d9cf':'#d9b08c','#f0e3d5':'#8f5f3d'});
bull=named('bull',bull);
const lady=(c,hair,o={})=>{const {l=25,r=25,m='happy'}=o,S='#b06c42';return `${el(-18,-5,15,7,'#7a4a2a')}${el(18,-5,15,7,'#7a4a2a')}${el(0,-222,19,17,hair)}${pa('M-28 -140h56l24 132q-52 14 -104 0z',c)}${ln('M-49 -22q49 13 98 0','#ffd23e',7)}${arm(-28,-128,l,S,S,58,18)}${arm(28,-128,r,S,S,58,18)}${pa('M-30 -142q30 -12 60 0l2 24h-64z','#d6336c')}${pa('M-32 -140L-14 -146L46 -40L30 -20z',c)}${ln('M-31 -139L31 -20','#ffd23e',4)}
${el(0,-182,41,41,hair)}${el(-37,-176,7,9,S)}${el(37,-176,7,9,S)}${el(-38,-165,4,4,'#ffd23e')}${el(38,-165,4,4,'#ffd23e')}${el(0,-176,35,36,S)}${pa('M-36 -180Q-32 -218 0 -219Q32 -218 36 -180Q24 -202 0 -207Q-24 -202 -36 -180z',hair)}${el(0,-196,4,4,'#e3342f')}${eyes(-177,14,m)}${mouth(-158,m)}${hair=='#d9d9df'?ln('M-23 -178a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M5 -178a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M-5 -178h10','#6b4a3a',2.5):''}`};
let nani=o=>lady('#e88a3a','#d9d9df',o), maa=o=>lady('#2c7fb8','#2a1712',o);
nani=named('nani',nani);
maa=named('ma',maa);
let farmer=o=>papa(o)+pa('M-42 -204Q-44 -244 0 -246Q44 -244 42 -204Q0 -222 -42 -204z','#ff8a1f')+ln('M-38 -216Q0 -236 38 -214M-30 -228Q4 -240 34 -226','#d9660a',4);
farmer=named('farmer',farmer);
// birds: about 80 tall, feet at 0,0, facing right
const bird=(c,w,bk,fly,tail)=>`${fly?'':ln('M-6 -14V0M8 -14V0',bk,4)}${pa('M-26 -34L-66 -24L-60 -44z',tail||w)}${el(0,-36,32,25,c)}${el(24,-60,20,19,c)}${pa('M40 -66L62 -57L40 -50z',bk)}${fly?pa('M-14 -44Q-34 -96 -52 -92Q-40 -50 10 -34z',w)+pa('M4 -44Q10 -90 -14 -98Q-22 -62 -10 -36z',c):el(-6,-36,20,13,w)}${el(29,-64,5,5.5,'#fff')}${el(30,-64,3,3.5,K)}`;
let crow=f=>bird('#3a3f4e','#262a36','#8a8f9c',f), parrot=f=>bird('#3fae4c','#2c8a3a','#e3342f',f,'#3a8fd0'), myna=f=>bird('#6b4a36','#4a3226','#ffb21a',f,'#fff')+el(33,-64,7,4,'#ffb21a')+el(30,-64,3.4,3.6,K);
crow=named('crow',crow);
parrot=named('parrot',parrot);
myna=named('mynah',myna);
let peacock=()=>`${[-75,-50,-25,0,25,50,75].map(a=>`<g transform="translate(0 -50) rotate(${a})">${pa('M-8 0Q-22 -90 0 -120Q22 -90 8 0z','#1f9e6e')}${el(0,-96,12,15,'#ffd23e')}${el(0,-94,8,10,'#1f6fb2')}</g>`).join('')}${ln('M-8 -10V0M8 -10V0','#8a5a2a',4)}${el(0,-36,24,30,'#1d63c4')}${el(0,-86,17,17,'#1d63c4')}${ln('M0 -70v20','#1d63c4',18)}${ln('M0 -102v-16M-5 -101l-6 -14M5 -101l6 -14','#1d63c4',3)}${el(0,-119,3,3,'#ffd23e')}${eyes(-88,8,'',3.5)}${pa('M-5 -82h10l-5 9z','#ffb21a')}`;
peacock=named('peacock',peacock);
let turtle=(m='',hid)=>`${el(-34,-10,15,11,'#7fb546')}${el(34,-10,15,11,'#7fb546')}${hid?'':ln('M44 -24Q70 -26 74 -48','#7fb546',22)+el(78,-58,25,23,'#8dc653')+el(72,-62,4,5,K)+el(88,-62,4,5,K)+(m=='sing'?el(82,-48,6,7,'#7c1f2a'):ln(m=='shy'?'M75 -48h12':'M73 -50q8 8 16 0',K,3))}${pa('M-60 -16Q-56 -82 0 -82Q56 -82 60 -16z','#9a6b35')}${pa('M-64 -20h128v8q-64 12 -128 0z','#c99a55')}${[[-26,-42],[0,-56],[26,-42]].map(p=>el(...p,12,10,'#b98645')).join('')}`;
turtle=named('turtle',turtle);
let fish=(c='#3a8fd0')=>`${pa('M-34 0L-68 -24V24z',c)}${el(0,0,42,26,c)}${pa('M-6 -24q16 -20 26 2z','#2a6ea8')}${el(-4,4,12,8,'#8ecbf0')}${el(22,-6,6,7,'#fff')}${el(23,-6,3.5,4.5,K)}${ln('M28 8q6 2 10 -3',K,3)}`;
fish=named('fish',fish);
let fly=(c='#ffd23e')=>`${el(-20,-14,20,17,c)}${el(20,-14,20,17,c)}${el(-16,13,14,12,'#ffb21a')}${el(16,13,14,12,'#ffb21a')}${el(-21,-14,7,6,'#ff7bac')}${el(21,-14,7,6,'#ff7bac')}${ln('M0 -20V20',K,8)}${ln('M0 -22l-9 -14M0 -22l9 -14',K,3)}`;
fly=named('butterfly',fly);
// ---- more things ----
let bloom=(c='#ff5a8a',s=1)=>`<g transform="scale(${s})">${ln('M0 0V-44','#3d9440',5)}${pa('M0 -14q18 -14 24 -2q-12 12 -24 2z','#3d9440')}${[0,60,120,180,240,300].map(a=>el(14*Math.cos(a*Math.PI/180),-56+14*Math.sin(a*Math.PI/180),10,10,c)).join('')}${el(0,-56,9,9,'#ffd23e')}</g>`;
bloom=named('flower',bloom);
let rose=`${ln('M0 0V-56','#3d9440',6)}${pa('M0 -20q22 -18 30 -4q-14 16 -30 4zM0 -32q-22 -16 -28 -2q12 14 28 2z','#3d9440')}${el(0,-76,26,24,'#d81e3a')}${ln('M-12 -78q12 -18 24 0q-4 16 -18 8q-4 -12 8 -10','#8f0f25',4)}`;
rose=named('rose',rose);
const keyShape=(c,w)=>`<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><circle cx="-26" cy="0" r="15"/><path d="M-10 0H40M26 0v14M38 0v14"/></g>`;
let key=keyShape('#fff',17)+keyShape('#e0a100',9);
key=named('key',key);
let sweet=`${el(0,2,46,11,'#d5d8e2')}${[[-20,-10],[20,-10],[0,-14],[-10,-30],[12,-30]].map(p=>el(...p,14,13,'#ff9a1f')+el(p[0]-4,p[1]-4,3,3,'#ffd9a0')).join('')}`;
sweet=named('sweet',sweet);
let book=`${pa('M0 -10Q-30 -32 -70 -20V40Q-30 28 0 50z','#fff')}${pa('M0 -10Q30 -32 70 -20V40Q30 28 0 50z','#f4efe6')}${ln('M0 -10V50M-70 -20V40Q-30 28 0 50Q30 28 70 40V-20Q30 -32 0 -10Q-30 -32 -70 -20','#d9482b',6)}${ln('M-54 -4q22 -4 40 6M-54 14q22 -4 40 6M54 -4q-22 -4 -40 6M54 14q-22 -4 -40 6','#9aa',4)}`;
book=named('book',book);
let crown=`${pa('M-60 34L-70 -34L-32 0L0 -50L32 0L70 -34L60 34z','#ffd23e')}${re(-60,28,120,16,'#f0a800',4)}${el(0,14,9,9,'#e3342f')}${el(-34,16,6,6,'#3a8fd0')}${el(34,16,6,6,'#3a8fd0')}`;
crown=named('crown',crown);
let shoe=(c='#e3342f')=>`${pa('M-50 -44Q-30 -34 -8 -44Q10 -20 46 -18Q62 -14 58 0H-50Q-58 -22 -50 -44z',c)}${re(-54,-6,114,9,'#fff',4)}${ln('M-8 -34l12 -8M4 -26l12 -8','#fff',4)}${el(-30,-40,20,6,'#8f1a16')}`;
shoe=named('shoe',shoe);
let swing=(g)=>`${ln('M-40 -250L-34 -60M40 -250L34 -60','#8a5a2a',5)}${g||''}${re(-48,-62,96,11,'#8a5a2a',4)}`;
swing=named('swing',swing);
let train=(c='#2f7fd0')=>`${[0,1].map(i=>`<g transform="translate(${-150-i*120} 0)">${re(0,-78,108,62,i?'#ffb21a':'#e3342f',8)}${re(12,-66,36,26,'#d8f0fa',4)}${re(60,-66,36,26,'#d8f0fa',4)}${el(26,-10,14,14,K)}${el(82,-10,14,14,K)}${el(26,-10,5,5,'#fff')}${el(82,-10,5,5,'#fff')}${ln('M108 -26h14',K,6)}</g>`).join('')}${re(-28,-116,62,100,c,8)}${re(-18,-104,42,34,'#d8f0fa',4)}${re(20,-72,84,56,c,12)}${re(66,-104,18,36,K,3)}${re(60,-110,30,10,'#ffd23e',3)}${pa('M100 -18l28 16H92z','#ffd23e')}${[0,44,84].map(x=>el(x,-10,15,15,K)+el(x,-10,5,5,'#fff')).join('')}${el(74,-130,12,9,'#fff')}${el(56,-148,17,12,'#fff')}`;
train=named('train',train);
let bananas=[[-46,'#f2b705'],[-14,'#ffd23e'],[18,'#ffdf5e']].map(([a,c])=>`<g transform="translate(-6 -30) rotate(${a})">${pa('M-6 0Q-30 44 2 84Q8 90 12 82Q0 44 12 0z',c)}${pa('M2 84Q8 90 12 82l-3 -7l-8 3z','#6b4425')}</g>`).join('')+re(-14,-42,20,18,'#8a6a1f',5);
bananas=named('bananas',bananas);
let wheel=(c=['#e3342f','#ffb21a','#3a8fd0','#3fae4c','#7b3fb5','#ff7bac'])=>`${ln('M0 -110L-50 0M0 -110L50 0','#7a5230',9)}<circle cx="0" cy="-110" r="78" fill="none" stroke="#d6336c" stroke-width="7"/>${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3,x=78*Math.cos(a),y=-110+78*Math.sin(a);return ln(`M0 -110L${x} ${y}`,'#d6336c',4)+pa(`M${x-16} ${y}h32l-5 22h-22z`,c[i])}).join('')}${el(0,-110,9,9,'#ffd23e')}`;
wheel=named('wheel',wheel);
let apple=`${pa('M0 -26Q-46 -48 -48 4Q-42 50 -10 46Q0 42 10 46Q42 50 48 4Q46 -48 0 -26z','#e3342f')}${ln('M0 -26q0 -18 8 -26','#6b4425',6)}${pa('M6 -36q18 -20 34 -8q-14 16 -34 8z','#3d9440')}${el(-24,-8,7,12,'#ff8a80')}`;
apple=named('apple',apple);
let cart=(g='')=>`${g}${re(-90,-74,180,32,'#c97b4a',5)}${re(-90,-74,180,9,'#8a4f2a',4)}${el(-52,-22,22,22,'#5b3a22')}${el(52,-22,22,22,'#5b3a22')}${el(-52,-22,12,12,'#c97b4a')}${el(52,-22,12,12,'#c97b4a')}${ln('M-80 -74V-186M80 -74V-186','#8a4f2a',7)}${pa('M-104 -180L-84 -214H84L104 -180z','#e3342f')}${[-60,-12,36].map(x=>pa(`M${x} -214h24l8 34h-32z`,'#fff')).join('')}`;
cart=named('cart',cart);
let jalebi=`<g fill="none" stroke="#ff8a1f" stroke-width="7" stroke-linecap="round"><path d="M0 0q6 -10 14 0q4 16 -14 18q-24 0 -22 -20q4 -24 28 -22q28 4 24 30"/></g>`;
jalebi=named('jalebi',jalebi);
let bag=(c='#a07a4a')=>`${ln('M-24 -70Q0 -108 24 -70','#7a5a30',7)}${pa('M-38 -72H38Q56 -20 44 0H-44Q-56 -20 -38 -72z',c)}${pa('M-20 -44q12 -8 20 4q-8 14 -20 8zM12 -24q14 -6 18 6q-10 10 -20 4z','#7f5f38')}`;
bag=named('bag',bag);
let coin=`${el(0,0,56,56,'#e0a100')}${el(0,0,45,45,'#ffd23e')}<text x="0" y="22" text-anchor="middle" font-size="62" font-weight="700" fill="#a87400" font-family="Mukta">₹</text>`;
coin=named('coin',coin);
let roti=(r=0,f='')=>`<g transform="rotate(${r})">${el(0,0,42,42,'#e6b873')}${el(0,0,36,36,'#f4d199')}${[[-20,-20],[22,-16],[-24,14],[16,24],[2,-28]].map(p=>el(...p,5,4,'#b97a3a')).join('')}</g>${eyes(-4,12,f,4.5)}${mouth(12,f)}`;
roti=named('roti',roti);
const run=ln('M-12 38L-22 58h-8M12 38L24 54h9','#8a5a2a',5);
let drum=`<g transform="rotate(-12)">${pa('M-62 -36Q0 -62 62 -36V36Q0 62 -62 36z','#c0392b')}${ln('M-56 -38L-28 48L0 -52L28 48L56 -38','#ffd23e',5)}${el(-64,0,15,38,'#fff1d9')}${el(64,0,15,38,'#fff1d9')}${el(64,0,7,17,K)}</g>`;
drum=named('drum',drum);
let boat=`${pa('M-62 -14H62L42 18H-42z','#d9482b')}${re(-62,-18,124,8,'#ffd23e',3)}${ln('M0 -16V-92','#6b4425',6)}${pa('M6 -90L52 -28H6z','#fff')}${pa('M-6 -78L-40 -28H-6z','#8fd3ea')}`;
boat=named('boat',boat);
let plant=`${pa('M-26 -30H26L18 0H-18z','#c9622f')}${re(-30,-38,60,11,'#e07a40',3)}${ln('M0 -38V-86','#3d9440',6)}${pa('M0 -52q-34 -28 -40 -2q18 18 40 2zM0 -62q34 -28 40 -2q-18 18 -40 2zM0 -80q-16 -28 0 -40q16 12 0 40z','#4fb04a')}`;
plant=named('plant',plant);
let moon=(x,y,s=1)=>el(x,y,58*s,58*s,'#fff6cf',"opacity='.25'")+el(x,y,44*s,44*s,'#fff3b8')+el(x-14*s,y-10*s,8*s,7*s,'#efdc8c')+el(x+16*s,y+12*s,10*s,8*s,'#efdc8c')+el(x+10*s,y-20*s,5*s,4*s,'#efdc8c');
moon=named('moon',moon);
let kite=(s=1)=>`<g transform="scale(${s}) rotate(12)">${pa('M0 -50L-38 0H0z','#e3342f')}${pa('M0 -50L38 0H0z','#ffd23e')}${pa('M-38 0L0 52V0z','#3a8fd0')}${pa('M38 0L0 52V0z','#3fae4c')}${pa('M-12 64L0 50L12 64z','#ff7bac')}${ln('M0 -50V50M-38 0H38','#fff',3)}</g>`;
kite=named('kite',kite);
let star=(x,y,r=4,c='#fff')=>pa(`M${x} ${y-r*2}L${x+r*.6} ${y-r*.6}L${x+r*2} ${y}L${x+r*.6} ${y+r*.6}L${x} ${y+r*2}L${x-r*.6} ${y+r*.6}L${x-r*2} ${y}L${x-r*.6} ${y-r*.6}z`,c);
star=named('star',star);
let milk=`${el(0,0,38,9,'#8fb0c4')}${pa('M-36 -14H36Q30 2 0 2T-36 -14z','#c9d8e2')}${el(0,-14,36,8,'#fff')}`;
milk=named('milk',milk);
let grass=`${[-30,-18,-6,6,18,30].map((x,i)=>ln(`M${x*.4} 24Q${x} -10 ${x*1.5} ${-34-(i%2)*10}`,i%2?'#4fb04a':'#2f8a3a',8)).join('')}${re(-16,8,32,8,'#ffd23e',3)}`;
grass=named('grass',grass);
let box=(g='')=>`${g}${pa('M-80 -58H80L70 0H-70z','#c89058')}${re(-86,-68,172,16,'#dba970',3)}`;
box=named('box',box);
let letter=`${re(-60,-40,120,80,'#fff',5)}${ln('M-58 -38L0 8L58 -38M-60 -40H60V40H-60z','#d9482b',5)}${el(0,8,10,10,'#e3342f')}`;
letter=named('letter',letter);
let cake=`${re(-60,-46,120,46,'#ff9ac0',6)}${pa('M-60 -46h120v14q-10 14 -20 0q-10 14 -20 0q-10 14 -20 0q-10 14 -20 0q-10 14 -20 0q-10 14 -20 0z','#fff')}${re(-40,-80,80,34,'#fff1d9',5)}${[-24,0,24].map((x,i)=>re(x-3,-104,6,24,['#3a8fd0','#e3342f','#3fae4c'][i],2)+el(x,-111,4.5,7,'#ffb21a')).join('')}`;
cake=named('cake',cake);
let bush=(c='#3d9440')=>el(-36,-24,38,30,c)+el(36,-24,38,30,c)+el(0,-38,46,40,c)+re(-70,-22,140,22,c,10);
bush=named('bush',bush);
const field=l=>l.map(([x,y,s,c])=>at(x,y,s,bloom(c))).join('');
const C=['#ff5a8a','#ffd23e','#5b8def','#e3342f','#ff9a1f'];
let say=(x,y,g)=>`${el(x,y,54,40,'#fff')}${pa(`M${x-30} ${y+24}l-16 34l40 -20z`,'#fff')}${at(x,y,1,g)}`;
say=named('thought-bubble',say);
// ---- more places ----
let pond=(sky='#bfe8f7')=>ground(sky,'#a5d86e','#6cbf4b')+el(530,350,270,60,'#5bb8e0')+el(470,335,70,6,'#a9dcf0')+el(640,365,80,6,'#a9dcf0');
pond=named('pond',pond);
let room=(w='#ffe9bd')=>re(0,0,800,400,w)+re(0,320,800,80,'#c97b4a')+re(0,316,800,8,'#a9602f');
room=named('room',room);
let win=(x,y,c='#8fd3ea')=>re(x-6,y-6,142,122,'#8a4f2a',8)+re(x,y,130,110,c,4);
win=named('window',win);
const bars=(x,y)=>ln(`M${x+65} ${y}v110M${x} ${y+55}h130`,'#8a4f2a',6);
const dusk=re(0,0,800,400,'#2b3672')+[[60,60],[150,120],[260,50],[380,90],[470,40],[720,150],[340,180],[90,200],[560,190],[660,60]].map(p=>star(...p,4)).join('');
let roof=dusk+pa('M0 310h90v-50h70v50h120v-70h60v70h460v90H0z','#1d2550')+re(0,340,800,60,'#b5654a')+[...Array(17)].map((_,i)=>re(i*50,308,14,34,'#d98a68')).join('')+re(0,300,800,12,'#d98a68',4);
roof=named('roof',roof);
let fair=day+at(640,330,1.25,wheel())+ln('M0 50Q200 110 400 50T800 50','#fff',3)+[...Array(16)].map((_,i)=>{const x=25+i*50,y=50+30*Math.sin(x/400*Math.PI*1)*(x<400?1:1);return pa(`M${x-11} ${y+4}h22l-11 24z`,C[i%5])}).join('');
fair=named('fair',fair);
let eve=ground('#ffc48a','#b8b45c','#7a9c48');
eve=named('eve',eve);
const sunHalf=el(620,262,60,60,'#ff7a3d');
Object.assign(S,{
d1:jungle+wood+at(240,380,1,uma({r:95}))+at(530,378,1,deer()),
d2:jungle+wood+at(150,380,.8,uma({l:60,r:120,m:'scared'}))+`<g transform="translate(450 345) rotate(82)">${deer({l:130,r:130,m:'scared'})}</g>`+el(405,372,34,15,'#9a9f98')+star(690,200,9,'#ffd23e')+star(700,290,7,'#ffd23e')+star(640,170,7,'#ffd23e'),
d3:jungle+wood+at(480,384,1.15,deer({l:10,r:10,m:'sad'}))+pa('M509 200q-8 13 0 17q8 -4 0 -17z','#5bb8e8')+at(310,382,1,uma({l:20,r:80})),
d4:jungle+wood+at(270,382,1.05,uma({l:25,r:88}))+at(345,265,.95,sweet)+at(520,382,1.05,deer({l:80,r:20})),
d5:jungle+wood+at(400,374,1.2,deer({l:150,r:110,k:1}))+at(190,382,.9,uma({l:150,r:150}))+note(530,120,'#d6336c')+note(280,110,'#7b3fb5'),
d6:eve+sunHalf+pa('M0 290Q180 210 400 270T800 240V400H0z','#b8b45c')+pa('M0 335Q220 300 430 328T800 318V400H0z','#7a9c48')+at(90,330,1,tree())+at(280,382,1,uma({l:20,r:150}))+at(600,350,.72,deer({l:150,r:20})),
e1:day+at(610,345,1.4,house)+at(270,384,1.15,nani({l:115,r:115,m:'scared'}))+say(430,90,at(-6,-4,.95,key)),
e2:pond()+at(150,380,1,uma({r:80}))+at(520,335,1.7,fish())+el(620,300,8,8,'#dff3ff')+el(636,275,5,5,'#dff3ff'),
e3:pond()+at(150,380,1,uma({l:20,r:130}))+at(400,170,2.1,fly())+at(560,350,1,fish())+flowers([[60,360,'#fff'],[260,385,'#ff7bac']]),
e4:pond()+at(480,320,1.25,elephant())+at(160,382,.9,uma({r:40}))+ln('M434 250q-4 40 -2 70','#a9dcf0',7),
e5:pond()+at(520,350,1.35,elephant({up:1}))+at(612,128,1.2,key)+at(210,382,1.05,uma({l:40,r:125}))+star(660,90,7,'#ffd23e')+star(560,80,6,'#ffd23e'),
e6:day+at(660,340,1.1,house)+at(420,384,1.12,nani({l:140,r:140}))+at(210,380,1,uma({l:150,r:120,k:1}))+at(540,182,1,key)+note(320,110,'#d6336c')+note(560,90,'#7b3fb5'),
f1:day+sun(620,230)+pa('M0 290Q180 210 400 270T800 240V400H0z','#a5d86e')+pa('M0 335Q220 300 430 328T800 318V400H0z','#6cbf4b')+at(360,375,1.7,turtle('shy'))+flowers([[120,360,'#fff'],[640,370,'#ff7bac']]),
f2:day+sun(690,80)+at(220,380,1.05,uma({l:20,r:90}))+at(500,378,1.45,turtle('shy')),
f3:day+at(200,382,1.15,donkey({l:115,r:115,m:'sing'}))+note(320,120,'#d6336c')+note(380,180,'#7b3fb5')+note(90,110,'#1f6fb2')+at(560,378,1.45,turtle('',1))+ln('M650 270l14 -16M560 235v-20M470 270l-14 -16','#fff',6),
f4:day+sun(690,80)+at(220,380,1.05,uma({l:20,r:92}))+at(280,300,1,rose)+at(540,378,1.45,turtle('',1)),
f5:day+at(190,380,1,uma({l:120,r:120}))+at(335,378,.95,rose)+at(560,378,1.7,`<g transform="scale(-1 1)">${turtle('shy')}</g>`)+ln('M470 230l-14 -14M500 212l-4 -20','#fff',6),
f6:day+sun(100,80)+at(440,376,1.65,turtle('sing'))+at(230,382,.95,uma({l:150,r:120}))+at(690,382,.95,donkey({l:120,r:120,m:'sing'}))+note(420,170,'#d6336c')+note(560,140,'#7b3fb5')+note(340,100,'#1f6fb2'),
g1:day+sun(110,85)+at(560,350,1.45,tree())+at(400,345,1,swing(at(0,38,.92,uma({l:150,r:150,k:1})))),
g2:day+at(180,345,1,swing(at(0,38,.92,uma({l:150,r:120,k:1,m:'scared'}))))+re(60,82,260,14,'#8a5a2a',6)+`<g transform="translate(600 170) rotate(28)">${shoe()}</g>`+ln('M300 230Q400 120 520 140','#fff',6,'stroke-dasharray="4 18"'),
g3:day+flowers([[90,360,'#fff'],[720,375,'#ff7bac']])+at(500,378,2.5,shoe())+at(230,382,.95,mouse({l:120,r:120})),
g4:day+`<g transform="translate(400 300) rotate(-10)">${at(-70,-60,.8,mouse({l:150,r:150}))}${at(0,0,2.4,shoe())}</g>`+el(400,376,120,11,'#4c9a35')+ln('M270 370q-16 -14 -14 -32M540 370q16 -14 14 -32','#fff',7),
g5:day+at(200,382,1.1,uma({l:120,r:120,m:'scared'}))+at(540,310,1.8,shoe())+el(540,376,90,9,'#4c9a35')+ln('M440 360q-14 -12 -12 -28M640 360q14 -12 12 -28','#fff',6),
g6:day+sun(110,85)+at(200,382,1.05,uma({l:20,r:60}))+at(330,378,1.2,milk)+at(470,382,.9,mouse({l:90,r:40}))+at(650,380,1.3,shoe()),
h1:day+sun(700,80)+field([[90,370,.9,C[0]],[160,385,1,C[1]],[480,375,1,C[2]],[560,388,1.1,C[0]],[640,372,.9,C[4]],[720,386,1,C[3]]])+at(330,382,1.1,amrita({l:20,r:92}))+at(393,318,1,bloom()),
h2:day+wood+at(400,384,1.25,deer({l:20,r:20,m:'sad'}))+say(570,95,at(0,24,.75,grass)),
h3:day+field([[80,375,1,C[1]],[720,380,1,C[2]]])+at(240,382,1.05,amrita({l:120,r:120,m:'scared'}))+at(500,382,1.15,deer({l:20,r:60}))+at(530,250,.9,bloom()),
h4:day+wood+`<g transform="translate(470 384) rotate(-7)">${at(0,0,1.15,deer({l:15,r:15,m:'sad'}))}</g>`+at(270,382,1,amrita({l:20,r:50,m:''})),
h5:day+sun(690,80)+at(260,382,1.05,amrita({l:20,r:90}))+at(338,265,1.1,grass)+at(530,382,1.12,deer({l:90,r:30})),
h6:day+sun(110,80)+at(400,350,1.05,deer({l:150,r:150,k:1}))+el(400,380,60,8,'#4c9a35')+at(200,365,.95,amrita({l:150,r:120,k:1}))+el(200,382,46,7,'#4c9a35')+at(610,365,.95,uma({l:120,r:150,k:1}))+el(610,382,46,7,'#4c9a35'),
i1:fair+at(330,382,1.05,papa({l:20,r:20}))+at(200,384,.95,uma({l:120,r:60})),
i2:day+ln('M0 372h800','#6b4425',7)+at(590,366,1.25,train())+at(110,384,.95,uma({l:40,r:120})),
i3:day+at(570,376,1.35,cart([-50,0,50].map(x=>at(x,-104,.8,bananas)).join('')))+at(280,382,1.08,papa({l:20,r:75}))+at(362,265,.9,bananas)+at(140,384,.92,uma({r:120})),
i4:day+at(610,376,1.35,cart())+at(340,382,1.08,papa({l:115,r:115}))+at(170,384,.95,uma({l:110,r:110,m:'scared'}))+say(480,70,at(0,-8,.7,bananas)),
i5:day+at(560,384,1.1,goat({l:60,r:60}))+at(330,376,1.35,cart())+[[640,372,20],[470,385,80],[690,386,-40]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(.55)">${pa('M0 -20Q-30 -10 -28 20Q-10 10 0 0Q10 10 28 20Q30 -10 0 -20z','#ffd23e')}</g>`).join('')+at(110,384,.92,uma({l:20,r:110})),
i6:fair+ln('M0 384h800','#6b4425',7)+at(430,378,1.4,`${at(-86,-60,.5,goat())}${at(-206,-60,.5,papa())}${at(-240,-60,.45,uma({l:140}))}${train()}`)+at(705,120,1.1,jalebi),
j1:day+sun(110,80)+at(330,378,2.1,myna())+at(540,380,1.7,bag()),
j2:day+at(200,382,1.05,uma({l:20,r:95}))+at(620,378,1.4,bag())+at(470,378,1.6,`<g transform="scale(-1 1)">${myna()}</g>`),
j3:day+at(210,384,1.2,bull({l:20,r:100}))+at(600,378,1.4,bag())+at(450,378,1.5,`<g transform="scale(-1 1)">${myna()}</g>`)+say(360,70,at(0,0,.5,coin)),
j4:day+sun(700,80)+at(400,384,1.25,bull({l:60,r:60}))+at(400,142,1,myna())+at(485,310,.75,bag())+ln('M180 250h-70M190 290h-90M180 330h-70','#fff',7),
j5:re(0,0,800,400,'#bfe8f7')+sun(110,80)+pa('M0 260Q400 200 800 260V400H0z','#b07a45')+ln('M0 310Q400 260 800 310M0 355Q400 310 800 355','#94632f',6)+at(400,190,1.5,myna(1))+`<g transform="translate(395 185) rotate(160) scale(.8)">${bag()}</g>`+[...Array(26)].map((_,i)=>el(300+(i*53)%230,280+(i*37)%105,5,7,'#ffe08a')).join(''),
j6:day+sun(110,80)+field([...Array(20)].map((_,i)=>[25+(i*83)%760,335+(i*29)%58,.8+(i%3)*.15,C[i%5]]).sort((a,b)=>a[1]-b[1]))+at(400,360,1,bull({l:120,r:120}))+at(400,165,.8,myna())+at(210,370,.9,uma({l:150,r:120}))+field([[300,392,1,C[0]],[480,390,1.1,C[2]],[120,392,1,C[1]],[580,394,1,C[3]]]),
k1:room()+win(90,60)+bars(90,60)+at(330,384,1.15,nani({l:20,r:70}))+re(440,290,260,16,'#8a4f2a',5)+re(460,300,14,80,'#8a4f2a')+re(666,300,14,80,'#8a4f2a')+at(570,240,1.15,roti()),
k2:day+at(160,350,1.4,house)+`<g transform="translate(520 300) scale(1.3)">${run}${roti(20,'happy')}</g>`+ln('M430 270h-70M425 305h-90M430 340h-70','#fff',7)+at(320,384,.75,nani({l:115,r:120,m:'scared'})),
k3:day+at(150,330,1.2,tree())+at(330,240,1.6,parrot(1))+`<g transform="translate(610 310) scale(1.15)">${run}${roti(60,'happy')}</g>`+ln('M530 290h-60M525 325h-80','#fff',7),
k4:day+`<g transform="translate(690 310) scale(1)">${run}${roti(100,'happy')}</g>`+at(500,384,1.2,peacock())+at(290,384,1,donkey({l:120,r:120,k:1}))+at(130,220,1.2,parrot(1))+ln('M610 300h-28M612 330h-40','#fff',6),
k5:day+sun(700,80)+at(430,384,1.25,uma({l:60,r:60}))+at(345,345,.95,roti(130,'scared'))+star(300,290,8,'#ffd23e')+star(330,270,6,'#ffd23e')+star(280,330,6,'#ffd23e')+at(130,384,.9,peacock()),
k6:day+at(700,340,1,house)+at(550,384,1.05,nani({l:80,r:30}))+at(485,240,.8,roti())+at(330,384,.95,uma({l:60,r:60}))+at(330,300,.5,roti())+at(200,384,.9,donkey({l:60,r:60}))+at(200,308,.5,roti())+at(80,384,.9,peacock())+at(420,384,1,parrot())+at(440,392,.4,roti()),
l1:day+sun(110,80)+el(530,372,170,28,'#5bb8e0')+at(530,355,1.5,boat)+at(270,384,1.1,uma({l:120,r:85})),
l2:room('#d8ecf5')+win(560,60)+bars(560,60)+at(350,384,1.3,uma({l:15,r:15,m:'sad'}))+pa('M380 195q-8 13 0 17q8 -4 0 -17z','#5bb8e8')+say(490,90,at(0,16,.55,boat)),
l3:day+at(620,350,1.4,tree())+at(220,384,1.1,uma({l:20,r:20,m:'sad'}))+at(410,378,1.7,`<g transform="scale(-1 1)">${crow()}</g>`),
l4:day+at(380,150,1.5,crow(1))+[0,1,2,3,4,5,6,7,8].map(i=>at(60+i*85,370+(i%2)*15,.9,plant)).join('')+field([[100,330,.6,C[0]],[270,325,.6,C[1]],[440,330,.6,C[2]],[610,325,.6,C[3]],[740,328,.6,C[0]]]),
l5:pond()+at(550,345,1.7,boat)+at(512,322,.55,mouse({l:140,r:60}))+at(250,170,1.4,crow(1))+at(90,384,.85,uma({r:120})),
l6:pond()+at(260,384,1,uma({l:20,r:90}))+at(420,384,.75,mouse({l:80,r:120}))+at(590,350,1.4,boat)+at(120,378,1.3,crow()),
m1:roof+moon(610,100)+at(330,384,1.05,maa({l:20,r:20}))+at(210,386,.95,uma({l:30,r:150})),
m2:roof+moon(610,100,1.2)+at(440,384,.98,uma({l:30,r:145}))+at(290,384,1.08,maa({l:20,r:60})),
m3:roof+moon(680,85,.9)+at(360,386,1.12,uma({l:30,r:95}))+at(470,240,1.6,kite())+ln('M600 180H700q24 0 24 -20t-20 -18M560 220H760M60 160H190q22 0 22 -20t-18 -16','#9fb0ea',6),
m4:roof+moon(690,85,.9)+at(520,120,1.1,kite())+ln('M508 178Q440 260 268 292','#fff',2.5)+at(220,386,1,uma({l:30,r:100}))+at(400,386,.95,monkey({l:120,r:150})),
m5:roof+moon(700,80,.8)+at(590,110,.75,kite())+at(530,170,.9,cloud('#6d7bc0'))+at(670,180,.8,cloud('#6d7bc0'))+at(300,386,1.15,uma({l:15,r:70,m:'sad'}))+pa('M328 214q-8 13 0 17q8 -4 0 -17z','#8ecbf0')+ln('M378 335q40 -40 60 -10t50 -20','#fff',3),
m6:roof+moon(590,95,1.15)+at(490,75,.42,kite())+star(530,50,5,'#ffd23e')+star(450,105,5,'#ff7bac')+star(455,45,4,'#7fe0c0')+at(210,384,1.08,maa({l:20,r:140}))+at(340,386,1,uma({l:140,r:140})),
n1:room('#3b4470')+win(120,60,'#1d2550')+star(160,95,4)+star(210,130,4)+moon(225,90,.35)+bars(120,60)+re(480,70,150,250,'#8a4f2a',6)+re(492,82,126,238,'#b06a38',4)+el(602,205,6,6,'#ffd23e')+at(350,384,1.05,uma({l:20,r:60,m:'scared'}))+ln('M660 230q14 14 0 30M680 216q24 28 0 58','#fff',5),
n2:room('#3b4470')+re(400,50,240,270,'#8a4f2a',6)+re(414,64,212,256,'#1d2550')+moon(590,105,.5)+star(450,110,4)+star(520,90,4)+at(520,336,.62,cat({l:10,r:10,m:'sad'}))+ln('M466 260q-8 8 0 16t0 16M574 260q8 8 0 16t0 16','#9fd4f0',5)+at(270,384,1.1,uma({l:60,r:100})),
n3:room('#ffd9a8')+win(600,60,'#1d2550')+bars(600,60)+at(250,384,1.05,uma({l:20,r:60}))+at(330,378,.55,cat({l:10,r:10,m:'sad'}))+at(490,384,1.12,maa({l:80,r:30})),
n4:room('#ffd9a8')+at(180,384,1,uma({l:20,r:70}))+at(290,384,1.1,milk)+at(385,378,.6,cat({l:20,r:20}))+at(630,380,1.05,box(re(-66,-84,132,30,'#8fd3ea',12)))+at(520,384,1.02,papa({l:20,r:60})),
n5:day+sun(690,80)+at(160,350,1.3,house)+at(570,384,1.1,cat({l:90,r:30},'#e08a35'))+at(400,345,.65,cat({l:150,r:150,k:1}))+el(400,380,40,7,'#4c9a35'),
n6:day+sun(100,80)+at(230,384,1.1,uma({l:20,r:80}))+at(400,384,.65,cat({l:120,r:80}))+at(560,384,1.08,cat({l:60,r:140},'#e08a35'))+[[340,120],[470,90],[620,100]].map(([x,y])=>pa(`M${x} ${y}c-10 -22 -38 -10 -24 12l24 24l24 -24c14 -22 -14 -34 -24 -12z`,'#ff5a7a')).join(''),
o1:room('#ffe0ec')+win(440,60,'#ffd9a0')+el(505,150,30,30,'#ff9a3d')+re(440,150,130,20,'#7fb94f')+bars(440,60)+at(300,384,1.15,uma({l:30,r:110}))+el(170,110,46,46,'#fff')+el(170,110,46,46,'none','stroke="#d6336c" stroke-width="8"')+ln('M170 110V76M170 110V136',K,6),
o2:day+at(500,350,1.45,tree())+at(380,392,1,uma({l:12,r:12,m:'sad'}))+pa('M404 226q-7 12 0 15q7 -3 0 -15z','#5bb8e8')+leaf(250,372,20)+leaf(620,380,-20),
o3:day+sun(110,80)+at(480,190,1.7,`<g transform="scale(-1 1)">${crow(1)}</g>`)+at(365,130,.65,letter)+at(240,384,1.1,uma({l:20,r:150})),
o4:jungle+wood+at(230,376,1,uma({l:60,r:60,k:1,m:'scared'}))+at(520,330,.7,tiger())+at(640,330,.7,donkey())+at(420,345,.6,goat())+at(440,384,1.25,bush())+at(600,388,1.4,bush('#2f7a35'))+at(730,384,1.1,bush()),
o5:jungle+[...Array(26)].map((_,i)=>re((i*131)%790,(i*47)%190,9,9,C[i%5],2)).join('')+at(670,384,1.05,elephant({up:1}))+ln('M735 212q-20 -60 -50 -70M735 212q0 -70 -4 -90M735 212q16 -50 40 -60','#5bb8e0',6)+at(530,384,.95,tiger({l:120,r:120,m:'sing'}))+at(150,384,.9,donkey({l:150,r:110,k:1}))+at(410,384,.75,goat({l:130,r:130}))+at(280,386,.98,uma({l:140,r:140}))+at(50,384,1,crow())+note(470,110,'#d6336c'),
o6:jungle+[...Array(20)].map((_,i)=>re((i*131)%790,(i*47)%150,9,9,C[i%5],2)).join('')+at(80,384,.75,cow({l:120}))+at(700,384,.95,elephant({l:20,r:20}))+at(575,384,.88,tiger({l:120}))+at(180,384,.8,donkey({r:120}))+at(290,384,.95,uma({l:120,r:75}))+re(360,322,130,10,'#8a4f2a',4)+re(372,330,10,54,'#8a4f2a')+re(468,330,10,54,'#8a4f2a')+at(425,322,1.05,cake)+at(505,384,.55,mouse())+at(640,384,.55,cat())+at(110,170,1,parrot(1))
});
const icon2={deer:at(100,195,.75,deer()),sweet:at(100,118,1.7,sweet),sun:sun(100,100),book:at(100,88,1.25,book),nani:at(100,194,.78,nani()),key:at(94,100,1.9,key),fish:at(112,100,1.45,fish()),elephant:at(100,190,.82,elephant()),turtle:at(85,145,1.05,turtle()),rose:at(100,178,1.5,rose),sunrise:el(100,130,46,46,'#ff9a3d')+[-60,-30,0,30,60].map(a=>`<g transform="translate(100 130) rotate(${a})">${ln('M0 -58v-18','#ffb21a',8)}</g>`).join('')+re(0,130,200,60,'#fff')+ln('M20 134h160','#6cbf4b',10),crown:at(100,100,1.2,crown),mouse:at(92,192,.8,mouse()),shoe:at(98,125,1.4,shoe()),swing:at(100,225,.8,swing()),amrita:at(100,192,.85,amrita()),farmer:at(100,192,.72,farmer({r:25})),train:at(140,140,.46,train()),banana:at(88,75,1.45,bananas),wheel:at(100,190,.9,wheel()),apple:at(100,100,1.5,apple),mynah:at(100,165,1.6,myna()),bag:at(100,175,1.5,bag()),bull:at(98,190,.8,bull()),coin:at(100,100,1.35,coin),roti:at(100,100,1.9,roti()),parrot:at(100,165,1.6,parrot()),peacock:at(100,185,1,peacock()),drum:at(100,100,1.15,drum),crow:at(100,165,1.6,crow()),boat:at(100,140,1.35,boat),plant:at(100,185,1.4,plant),nine:`<text x="100" y="150" text-anchor="middle" font-size="150" font-weight="700" fill="#e3342f" font-family="Mukta">9</text>`,six:`<text x="100" y="150" text-anchor="middle" font-size="150" font-weight="700" fill="#3a8fd0" font-family="Mukta">6</text>`,moon:re(15,15,170,170,'#2b3672',24)+moon(100,100,1.2)+star(45,50)+star(160,150),kite:at(100,95,1.5,kite()),monkey:at(95,190,.82,monkey()),maa:at(100,194,.78,maa()),cat:at(95,192,.84,cat({},'#e08a35')),kitten:at(96,175,.65,cat()),box:at(100,140,1.05,box()),leaf:`<g transform="translate(100 100) rotate(-35)">${pa('M-80 0Q0 -72 80 0Q0 72 -80 0z','#4fb04a')}${ln('M-95 0H70M-30 0l24 -24M-30 0l24 24M10 0l22 -20M10 0l22 20','#2f7a35',5)}</g>`,letter:at(100,100,1.3,letter),tree:at(100,190,.62,tree()),friends:at(50,185,.6,donkey())+at(150,185,.6,tiger())+at(100,192,.62,uma())};
Object.assign(icon,icon2);

// Give each named group in a scene its own id: uma-1, tree-1, tree-2 ...
export const withIds=svg=>{const n={};return svg.replace(/<g data-name="([^"]+)"/g,(_,x)=>`<g id="${x}-${n[x]=(n[x]||0)+1}" data-name="${x}"`)};
export const scenes=S, icons=icon;
export const characters={uma:uma,papa:papa,donkey:donkey,goat:goat,cow:cow,tiger:tiger,deer:deer,elephant:elephant,mouse:mouse,monkey:monkey,cat:cat,amrita:amrita,bull:bull,nani:nani,ma:maa,farmer:farmer,crow:crow,parrot:parrot,mynah:myna,peacock:peacock,turtle:turtle,fish:fish,butterfly:fly};
export const things={"mango":mango,"cloud":cloud,"umbrella":brolly,"house":house,"harmonium":baja,"tree":tree,"flower":bloom,"rose":rose,"key":key,"sweet":sweet,"book":book,"crown":crown,"shoe":shoe,"swing":swing,"train":train,"bananas":bananas,"wheel":wheel,"apple":apple,"cart":cart,"jalebi":jalebi,"bag":bag,"coin":coin,"roti":roti,"drum":drum,"boat":boat,"plant":plant,"kite":kite,"milk":milk,"grass":grass,"box":box,"letter":letter,"cake":cake,"bush":bush};
export const backgrounds={day:day,wet:wet,jungle:jungle,roof:roof,fair:fair,eve:eve,pond:pond(),room:room(),'night-room':room('#3b4470')};
export {at,el,pa,ln,re,sun,moon,star,leaf,note,flowers,rain,puddle,say,win};
