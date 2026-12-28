/* The field, the drive, the announcers and getting around. */
window.G=(()=>{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(pointer:coarse)').matches;
const t0=Date.now(),secs=()=>Math.floor((Date.now()-t0)/1000);
const S={li:/linkedin/i.test(document.referrer)||location.hash==='#linkedin',box:false,miss:0,throws:0,trades:0,bestTrade:0,run:0,agree:0,called:0,award:'',shots:0,made:0};
const clock=()=>new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),day=()=>new Date().toLocaleDateString('en',{weekday:'long'});
const make=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const tabs=(box,items,on,start=0)=>{const bs=items.map((t,i)=>{const b=make('button','',t);b.onclick=()=>{set(i);on(i)};box.append(b);return b}),set=i=>bs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));set(start);return set};

/* chapters and the twenty plays, five yards each */
const CH={lab:{n:'Trade Lab',sub:'a web app I run'},job:{n:'My day job',sub:'marketing systems'},work:{n:'How I work',sub:'me and 8 AI agents'},film:{n:'Game film',sub:'2014 to now'},ot:{n:'Overtime',sub:''}};
const PLAN=[['trade','lab','trade','Make a trade'],['blend','lab','blend','Ruin the answer'],['log','lab','log-s','Read the releases'],['race','lab','race','Race two phones'],
 ['aud','job','aud','Text the right people'],['lead','job','lead-s','Pick two buyers'],['rows','job','rows','Find the bad records'],['wall','job','wall-s','Change 100 brands'],
 ['team','work','team','Run the AI team'],['calls','work','calls','Make the call'],['looks','work','looks','Pick a design'],['score','work','score','Read my report card'],
 ['reel','film','reel','Roll the tape'],['shot','film','shot','Take the last shot'],['traps','film','traps','Name that bad thought'],['award','film','award','Hand out an award'],
 ['bench','ot','bench','Visit the deep bench'],['run','ot','run-s','Run the ball'],['rule','ot','how','Write a rule'],['box','ot','box','Read the resume']];
const XP=[['season','trade','Double your title odds'],['aud3','aud','Solve all three coffee rounds'],['back','lead-s','Score 200 new leads'],['tenk','rows','Clean 10,000 records'],['week','team','Ship a week with no bugs'],['streak','shot','Hit three shots in a row'],['goal','run-s','Run the full 500 yards']],xp=new Set();
const got=new Set(),sawCh=new Set(),mainCh=['lab','job','work','film'];
const inCh=c=>PLAN.filter(p=>p[1]===c),gotCh=c=>inCh(c).filter(p=>got.has(p[0])).length;

/* ---------- commentary: [what the visitor did, Dale, Rhonda] ---------- */
const L={
 hi:['You showed up',"Welcome in! The visitor has the ball, and everybody is OPEN!",'Tap a name, Dale means. He gets like this.'],
 late:['You came late at night',()=>`It is ${clock()} and this visitor is still up!`,'Somebody go check on them.'],
 early:['You came early',()=>`${clock()}! Up before the grounds crew!`,'No snooze button in that house.'],
 work:['You came during work hours',()=>`It's ${clock()} on a ${day()}, folks!`,'That is company time, Dale.'],
 wkend:['You came on a weekend',()=>`On a ${day()}, no less! No days off!`,"They're avoiding a chore. I know the look."],
 eve:['You came in the evening','An evening kickoff here tonight!',"Dinner's done. Out comes the internet."],
 li:['You came from LinkedIn','Word from upstairs: they came from LINKEDIN!','Everybody act humbled and honored.'],
 clock:['You waited before throwing','The play clock is RUNNING!',"Pick any of them. It's not a trick."],
 miss:['You threw it at the grass','INCOMPLETE! There is nobody there!','Aim for a name. The grass has nothing to show you.'],
 miss2:['You did it again','Into the turf AGAIN!','You have to admire the commitment.'],
 lab:['You reached Trade Lab','CAUGHT! Trade Lab has it in stride!',"Nolan's group chat has heard enough about this one."],
 job:['You reached the day job','CAUGHT! They went with the DAY JOB!','Responsible. I like this visitor.'],
 workc:['You reached how I work','CAUGHT! They want to know HOW HE WORKS!','Eight agents and one human. Guess who gets blamed.'],
 film:['You reached the game film','CAUGHT! Roll the OLD TAPE!','There is a grill in it. Be warned.'],
 ot:['You reached overtime','We are going to OVERTIME!','I had dinner plans.'],
 idle:['You stopped for a while','The visitor has gone completely still.',"They're reading. People still do that."],
 idle2:['You stopped for a long while','Timeout on the field!','Could be deep thought. Could be a sandwich.'],
 fast:['You scrolled fast',"They're FLYING down the page!",'I ironed a shirt for this.'],
 left:['You left and came back',"They left! They're BACK!",'We said nothing about you while you were gone.'],
 unm:['You unmuted us',"We're back! What did we miss?",'Peace and quiet.'],
 plan:['You opened the game plan','They are checking the PLAYBOOK!','Twenty things, five yards each. I did the math for you.'],
 mid:['You crossed midfield',"They've crossed MIDFIELD!",'Most people check their phone by now. Some of them are on it.'],
 red:['You got close to the end zone','They are in the RED ZONE!','Dale, sit down. You will spill it.'],
 td:['You played all twenty','TOUCHDOWN! ONE HUNDRED YARDS! THEY DID IT ALL!','I have never seen anyone finish a portfolio. Hire them too.'],
 s_trade:['You found the trade table','Twenty-seven people, and none of them are REASONABLE!','Start with Ricky. He thinks PPR is a sauce.'],
 rival:['You picked a tough one',"Ooh, they're going after a SHARK!",'Bold. Usually ends in tears.'],
 yes:['You got a yes','DEAL! They shook on it!','And it actually helps their team. Take notes, Dale.'],
 badyes:['You made a trade that hurt you','They said yes! WOW, did they say yes!','Of course they did. Look at what you gave up.'],
 no:['You got turned down','REJECTED! Right at the line!','Try offering something they need. It works on people too.'],
 find:['You asked for help',"They've called for the COMPUTER!",'It checked over a thousand trades. You checked two.'],
 s_blend:['You reached the mixing desk','Eight experts, and they all think they are RIGHT!','Go on, break one.'],
 blend:['You made one expert go rogue','That expert has LOST HIS MIND!','And the answer barely moved. That is the whole idea.'],
 s_log:['You reached the release log','One hundred and seventy-nine RELEASES!','I have shipped one casserole since September.'],
 log:['You dug through the releases','Look at October eighth! ELEVEN in one day!','Somebody hide the coffee.'],
 race:['You raced the phones','And the new one WINS it by a mile!','You would have left at four seconds. I would have left at two.'],
 s_aud:['You reached the coffee shop','Eighty-four customers! Who gets a text?','Not the ones who said no, Dale. We have talked about this.'],
 aud:['You wrote a perfect audience','PERFECT! Every one of them, and nobody else!','That is the job. Right there. That is all of it.'],
 spam:['You texted everybody','They have texted EVERYONE!','There goes the unsubscribe button.'],
 s_lead:['You reached the leads','Five leads! Two phones! Who gets the CALL?','Never trust a man with nine blog posts.'],
 lead:['You found the two buyers','They picked BOTH buyers!','The sales team would like to marry you.'],
 leadno:['You called the wrong person',"Oh no. That's a TERM PAPER!",'Lovely chat, no sale.'],
 rows:['You cleaned the list','All four, FOUND! The list is CLEAN!','Nobody will ever know. That is how you know it worked.'],
 rowno:['You blamed a good record','FLAG on the play! That record was FINE!','Apologize to it.'],
 wall:['You changed 100 brands at once','One hundred brands, ONE click!','The old way was a hundred clicks and a cry.'],
 s_team:['You met the agents','Nine chairs, one HUMAN!','He is the one who looks tired.'],
 team:['You shipped something','It is SHIPPED! It is LIVE!','And three separate people tried to stop it. Good.'],
 stop:['You stopped a bad build','They pulled the PLUG!','Correct. If round two did not fix it, the plan was wrong.'],
 third:['You asked for a third round','A THIRD round of fixes!','Oh honey, no.'],
 calls:['You made eight calls','That is all EIGHT calls!','Management material. I am sorry to tell you.'],
 looks:['You picked a design','The pick is IN!','I liked the one with the paper. Nobody asked me.'],
 score:['You read the report card','He posted his own MISSES!','Dale has never once posted a miss.'],
 s_reel:['You reached the game film','Here comes the TAPE!','Everyone looks younger. It is rude.'],
 reel:['You watched the career tape','From the GRILL to the BIG LEAGUES!','He still knows how to clean a flat-top. Use that.'],
 s_shot:['You heard about the one-point loss','They were ALREADY talking about the next round!','To the faculty, Dale. They lost to the faculty.'],
 shot:['You made the shot','IT IS GOOD! IT IS GOOD! HISTORY IS FIXED!','Only took a decade.'],
 brick:['You missed the shot','Off the RIM!','So it runs in the site.'],
 traps:['You named all five','Five for FIVE on the bad thoughts!','I had four of those before breakfast.'],
 trapsx:['You worked through the bad thoughts','That is all FIVE bad thoughts!','I had four of those before breakfast.'],
 award:['You gave out an award','The envelope is OPEN! What a MOMENT!','I have seen smaller moments. Not many.'],
 bench:['You visited the bench','Deep, DEEP bench here!','He complained about nachos in writing. I respect that.'],
 s_run:['You reached the field game','A real football GAME, everybody!','Watch out for the quick sync. It is never quick.'],
 shop:['You asked the whole league','They called ALL TWENTY-SEVEN of them!','That is thirty-five thousand trades. I felt the building shake.'],
 season:['You doubled your title odds','Their title odds have DOUBLED!','Careful. That is how a person starts building an app.'],
 champ:['You won the title','CHAMPIONS! CHAMPIONS OF A LEAGUE THAT DOES NOT EXIST!','Still counts. Get the ring.'],
 aud3:['You solved all three audiences','Three for THREE at the coffee shop!','Somebody give this visitor a database.'],
 back:['You scored 200 strangers','It WORKS on people it has never MET!','That is the only test that matters, Dale.'],
 tenk:['You cleaned 10,000 records','TEN THOUSAND ROWS! SPOTLESS!','I would like you to look at my garage.'],
 s_week:['You took over the week','They are running the whole WEEK!','Wednesday is going to be a problem. Wednesday is always a problem.'],
 week:['You shipped a clean week','Friday, and NOTHING is on fire!','Unsettling.'],
 weekbad:['You shipped a bug','There is a BUG out there on the field!','And it has users.'],
 streak:['You hit three in a row','THREE STRAIGHT! Somebody call the FACULTY!','They have stopped answering.'],
 down1:['You made it to college','FIRST DOWN! They made it to COLLEGE!','Watch out for the group project.'],
 down3:['You reached the first office job','FIRST DOWN! They have a DESK now!','And eleven copies of the same contact.'],
 down5:['You reached this year','FIRST DOWN! It is TWENTY TWENTY-SIX!','Everything gets faster from here. It did for him too.'],
 goal:['You ran the whole career','FIVE HUNDRED YARDS! FROM THE GRILL TO THE GOAL LINE!','I am not crying. It is the onions.'],
 run:['You ran the ball','What a RUN!','Tackled by a meeting. Aren’t we all.'],
 run2:['You ran past 100 yards','They could go ALL THE WAY!','Somebody promote this person.'],
 how:['You asked how it knows',"Hold on. They're looking at OUR notes!",'Act natural.'],
 good:['Your rule was true','The rule is GOOD! New paint on the field!','The grounds crew is going to be furious.'],
 bad:["Your rule wasn't true",'NO GOOD! That never happened!',"Rules are rules, Dale. That's why we like them."],
 box:['You opened the resume','Straight to the resume! No nonsense!',"That's a recruiter. I can smell the calendar invite."],
 report:['You reached the final report','That is the FINAL WHISTLE!','You can go home now. We live here.']
};
const calm=new Set(['late','early','work','wkend','eve','li','idle','idle2','clock','fast',...Object.keys(L).filter(k=>k.startsWith('s_'))]),told=new Set(),hist=[];
let muted=false,busy=0,tm=0,rt=0,pend=null;const val=x=>typeof x==='function'?x():x;
function line(who,text){const p=make('p','up');p.append(make('b','',who),make('span','',text));$('lines').append(p)}
function say(k,again){
  if(!L[k]||told.has(k)&&!again)return;const first=!told.has(k);told.add(k);if(first&&!muted){hist.push(k);log()}if(muted)return;
  const wait=(calm.has(k)?5200:1500)-(Date.now()-busy);if(calm.has(k)&&pend&&!calm.has(pend))return;clearTimeout(tm);pend=k;
  tm=setTimeout(()=>{pend=null;busy=Date.now();clearTimeout(rt);$('lines').textContent='';line('Dale',val(L[k][1]));rt=setTimeout(()=>line('Rhonda',val(L[k][2])),1200)},Math.max(0,wait));
}
function log(){$('log').textContent='';for(const k of hist.slice(-7)){const li=make('li');li.append(make('b','',L[k][0]),make('span','','Dale: “'+val(L[k][1])+'”'));$('log').append(li)}}
function fitBooth(){document.documentElement.style.setProperty('--booth',$('booth').offsetHeight+'px')}
$('mute').onclick=()=>{muted=!muted;$('booth').classList.toggle('off',muted);$('mute').textContent=muted?'Unmute':'Mute';$('mute').setAttribute('aria-pressed',muted);clearTimeout(tm);clearTimeout(rt);if(!muted)say('unm',true);fitBooth()};

/* ---------- the drive ---------- */
const hooks=[];
function gain(id,key){
  if(key)say(key,true);if(got.has(id))return;got.add(id);sawCh.add(PLAN.find(p=>p[0]===id)[1]);next();const y=got.size*5;
  $('gone').style.width=y+'%';$('ballm').style.left=`calc(4px + (100% - 42px)*${y/100})`;$('drive').setAttribute('aria-label',`Your drive: ${y} of 100 yards`);
  $('plus').classList.remove('go');G.cardUp&&G.cardUp(id);
  $('plan').textContent=`Game plan: ${y} yards`;$('count').textContent=`${y} of 100 yards`;flash=still?0:20;
  if(y===50)setTimeout(()=>say('mid'),7000);if(y===80)setTimeout(()=>say('red'),7000);if(y===100)setTimeout(()=>{say('td');setPaint('TOUCHDOWN');$('ask').textContent='All 100 yards. You have seen everything here.'},3500);
  mark();stops();hooks.forEach(f=>f());
}
function bonus(id,key){if(key)say(key,true);if(xp.has(id))return;xp.add(id);const p=$('plus');p.style.left=`clamp(8px,${got.size*5}%,calc(100% - 150px))`;p.textContent='+1 extra point';$('cardup').classList.remove('go');p.classList.remove('go');void p.offsetWidth;p.classList.add('go');flash=still?0:20;hooks.forEach(f=>f())}
function stops(){for(const c of document.querySelectorAll('.chap')){const s=c.querySelector('.stops');s.textContent='';for(const p of inCh(c.dataset.ch)){const b=make('button',got.has(p[0])?'ok':'',p[3]);b.onclick=()=>jump($(p[2]));s.append(b)}}}
function openPlan(){
  $('dp').textContent=got.size===20?'A perfect drive. All 100 yards.':`${got.size*5} yards so far. Each play is worth five.`;$('dc').textContent='';
  for(const c in CH){const d=make('div');d.append(make('h4','',CH[c].n));const u=make('ul');for(const p of inCh(c)){const li=make('li'),b=make('button',got.has(p[0])?'ok':'');b.append(make('span','',p[3]),make('i','',got.has(p[0])?'Done':'5 yards'));b.onclick=()=>{$('dlg').close();jump($(p[2]))};li.append(b);u.append(li)}d.append(u);$('dc').append(d)}
  {const d=make('div');d.append(make('h4','','Extra points, for the brave'));const u=make('ul');for(const[id,go,t]of XP){const li=make('li'),b=make('button',xp.has(id)?'ok':'');b.append(make('span','',t),make('i','',xp.has(id)?'Got it':'1 point'));b.onclick=()=>{$('dlg').close();jump($(go))};li.append(b);u.append(li)}d.append(u);$('dc').append(d)}
  const d=make('div');d.append(make('h4','','Around the field'));const u=make('ul');for(const[t,i]of[['Back to the field','stage'],['Your career cards','cards'],['Your post-game report','report']]){const li=make('li'),b=make('button','',t);b.onclick=()=>{$('dlg').close();i==='cards'?G.binder():jump($(i))};li.append(b);u.append(li)}d.append(u);$('dc').append(d);
  $('dlg').showModal();say('plan')}
$('plan').onclick=openPlan;$('dx').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
for(const s of document.querySelectorAll('[data-next]')){const me=s.dataset.next,i=mainCh.indexOf(me),nx=mainCh[i+1]||'ot',box=make('div','in'),r=make('div','row');box.append(make('h4','',nx==='ot'?'That is regulation. There is more.':'Nice drive. Where to next?'));
  const a=make('button','btn hot',nx==='ot'?'Go to overtime':'Throw it to '+CH[nx].n.replace('My','my').replace('How I','how I').replace('Game','game'));a.onclick=()=>pick(nx);const b=make('button','btn line','Back to the field');b.onclick=()=>jump($('stage'));r.append(a,b);box.append(r);s.append(box)}

/* ---------- the stadium ---------- */
const base=$('base'),fx=$('fx'),bc=base.getContext('2d'),fc=fx.getContext('2d');
let W=0,H=0,D=1,paint='NOLAN WEEKS',cur=null,flash=0,aimed='lab',ball=null,FY=.36;
const FAR=.24,SP={lab:[-.46,.47,-1,0],job:[-.155,.385,1,0],work:[.155,.385,-1,1],film:[.46,.47,1,1]};
const geo=(w=W,h=H,f=FY)=>{const hor=h*(f-FAR)/(1-FAR);return{hor,y:s=>hor+(h-hor)*s,half:Math.max(w,h*.95),w,h}};
function words(c,text,g,y1,y2,w){
  const o=document.createElement('canvas'),k=o.getContext('2d'),fh=Math.ceil((y2-y1)*1.5),F=`900 ${fh*1.25}px "Saira Extra Condensed","Arial Narrow",Impact,sans-serif`;
  o.height=fh;k.font=F;o.width=Math.ceil(k.measureText(text).width+8);k.font=F;k.fillStyle='#fff';const m=k.measureText(text);
  k.scale(1,fh/(m.actualBoundingBoxAscent+2));k.fillText(text,4,m.actualBoundingBoxAscent);
  for(let y=Math.floor(y1);y<y2;y++){const a=(y-g.hor)/(y2-g.hor),v=(y-y1)/(y2-y1),rw=w*(.3+.7*a);c.drawImage(o,0,Math.min(fh-1,v*fh),o.width,1,g.w/2-rw/2,y,rw,1.6)}
}
function scene(text,w=W,h=H,f=FY,d=D,mini=false){
  const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d'),g=geo(w,h,f),fy=g.y(FAR);
  const X=(u,s)=>w/2+u*g.half*s,V=(s,e)=>g.hor+(h-g.hor)*s*(1-e),rnd=rng(7);
  // everything sits at (sideways u, height e, distance z) and shares one camera with the field
  const sky=c.createLinearGradient(0,0,0,fy);sky.addColorStop(0,'#070b22');sky.addColorStop(.75,'#2a3b9e');c.fillStyle=sky;c.fillRect(0,0,w,fy+2);
  const ring=(o,e)=>{const U=1.15+o,zf=1/FAR+.4+o*2.2,q=.6+o,zc=zf-q*2.2,L=[];
    for(let i=0;i<=24;i++)L.push([-U,1/(1.2+(1/zc-1.2)*i/24)]);for(let i=1;i<=18;i++){const a=i/18*Math.PI/2;L.push([-(U-q)-q*Math.cos(a),zc+q*2.2*Math.sin(a)])}
    for(let i=1;i<8;i++)L.push([-(U-q)*(1-i/8),zf]);const M=L.map(([u,z])=>[-u,z]).reverse();L.push([0,zf],...M);return L.map(([u,z])=>[X(u,1/z),V(1/z,e),1/z])};
  const strip=(A,B,col)=>{c.fillStyle=col;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=B.length-1;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.fill()};
  const cols=['#5f7bff','#8ea2ff','#dfe6ff','#3650c4','#ff5636','#2b3b96'];
  const deck=(o1,e1,o2,e2,rows,bg)=>{const A=ring(o1,e1),B=ring(o2,e2);strip(A,B,bg);
    for(let r=rows-1;r>=0;r--){const v=(r+.5)/rows,P=ring(o1+(o2-o1)*v,e1+(e2-e1)*v);let need=0;
      for(let i=1;i<P.length;i++){const[p,q]=[P[i-1],P[i]],len=Math.hypot(q[0]-p[0],q[1]-p[1]);if(Math.max(p[0],q[0])<-9||Math.min(p[0],q[0])>w+9)continue;
        while(need<len){const m=need/len,s=p[2]+(q[2]-p[2])*m,R=Math.min(7.4*s,3)*d;need+=R*3.1;if(rnd()<.12)continue;c.fillStyle=cols[Math.floor(rnd()**1.7*6)];c.globalAlpha=.4+.5*rnd();c.beginPath();c.arc(p[0]+(q[0]-p[0])*m,p[1]+(q[1]-p[1])*m+(rnd()-.5)*R,R,0,7);c.fill()}need-=len}}
    c.globalAlpha=1;c.strokeStyle='#0a1036';for(let i=2;i<A.length;i+=i>24&&i<A.length-25?4:3){c.lineWidth=Math.max(1.2,9*A[i][2])*d;c.beginPath();c.moveTo(A[i][0],A[i][1]);c.lineTo(B[i][0],B[i][1]);c.stroke()}};
  const tower=(u,z,big)=>{const s=1/z,x=X(u,s),y=V(s,1.2),k=big*d,ty=Math.max(16*k,y-46*k),gl=c.createRadialGradient(x,ty,0,x,ty,150*k);gl.addColorStop(0,'rgba(214,225,255,.75)');gl.addColorStop(1,'rgba(200,214,255,0)');c.fillStyle=gl;c.fillRect(x-150*k,ty-150*k,300*k,300*k);c.fillStyle='#05081c';c.fillRect(x-2.5*k,ty,5*k,y-ty+30*k);c.fillRect(x-25*k,ty-11*k,50*k,22*k);c.fillStyle='#fff';for(let i=0;i<5;i++)for(let j=0;j<2;j++){c.beginPath();c.arc(x+(i-2)*9.4*k,ty+(j-.5)*9.4*k,3.4*k,0,7);c.fill()}};
  const tz=1/FAR+1.1;for(const m of[-1,1]){tower(m*.98,tz,mini?.5:w/d>900?1:.62);if(w/d>900)tower(m*1.42,tz-1.2,1.2)}
  strip(ring(.95,1.13),ring(1,1.24),'#0a1036');strip(ring(1,1.215),ring(1,1.24),'#aebcff');
  deck(.5,.68,.95,1.15,w/d>900?9:8,'#141d58');
  strip(ring(.42,.5),ring(.5,.7),'#070b22');strip(ring(.43,.55),ring(.43,.63),'#ff5636');
  deck(.04,.13,.42,.55,w/d>900?10:8,'#182468');
  const G=ring(0,0);c.fillStyle='#16309f';c.beginPath();G.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineTo(w*2,h*2);c.lineTo(-w,h*2);c.fill();
  strip(G,ring(0,.13),'#0b1240');strip(ring(0,.115),ring(0,.14),'#e8edff');
  // looking downfield: yard lines run across, five yards apart, and bunch up with distance. The last two bands are the end zone.
  const SL=.95,N=8,GL=6,Z=(1/FAR-1)/N,S=k=>1/(1+k*Z);
  const quad=(k1,k2,u1,u2,col,sh=0)=>{const a=S(k1),b=S(k2);c.fillStyle=col;c.beginPath();c.moveTo(X(u1+sh,b),g.y(b));c.lineTo(X(u2+sh,b),g.y(b));c.lineTo(X(u2,a),g.y(a));c.lineTo(X(u1,a),g.y(a));c.fill()};
  quad(-.3,GL,-SL,SL,'#2148e8');for(let k=1;k<GL;k+=2)quad(k,k+1,-SL,SL,'#1c3fd4');
  quad(GL,N,-SL,SL,'#ff5636');for(let i=0;i<12;i++){const u=-SL+i*(2*SL-.1)/12;quad(GL,N,u,u+.075,'#e0401f',.1)}
  for(const m of[-1,1])quad(-.3,N,m*SL,m*(SL+.03),'#fff');
  const thick=.018,LN='rgba(255,255,255,.45)',ha=w/d<620&&!mini?.09:.13,w1=mini?fy+(h-fy)*.2:h*(w/d<620?.72:.665),w2=mini?fy+(h-fy)*.82:h*(w/d<620?.85:.845);
  for(let k=1;k<GL;k++)quad(k-thick,k+thick,-SL,SL,LN);quad(GL-.03,GL+.03,-SL,SL,'#fff');quad(N-.04,N+.04,-SL-.03,SL+.03,'#fff');
  for(let k=0;k<GL*5;k++)if(k%5)for(const u of[-ha,ha,-SL+.035,SL-.035])if(Math.abs(u)>.5||g.y(S(k/5))<w1-3*d||g.y(S(k/5))>w2+6*d)quad(k/5-thick*.8,k/5+thick*.8,u-.018,u+.018,LN);
  // goalposts: crossbar at ten feet, uprights eighteen and a half apart
  {const s=S(N)*.985,ft=.95*g.half*s/80,y=g.y(s),x=w/2,T=Math.max(2.4*d,1.2*ft);c.fillStyle='#ffd23e';c.fillRect(x-T*.7,y-10*ft,T*1.4,10*ft);c.fillRect(x-9.25*ft-T/2,y-10*ft-T/2,18.5*ft+T,T);for(const m of[-1,1])c.fillRect(x+m*9.25*ft-T/2,y-30*ft,T,20*ft)}
  words(c,text,g,w1,w2,Math.min(w*.92,h*(mini?1.5:1.25)));
  return o;
}
const spot=k=>{const[u,s,px,py]=SP[k],g=geo();if(W/D<620)return[W/2+px*W*.25,g.y(FAR)+(py?168:94)*D];return[W/2+u*Math.min(W*.86,H*1.9),g.y(s+.045)]};
const qb=()=>[W/2,H-26*D];
function place(){for(const b of document.querySelectorAll('.rc')){const[x,y]=spot(b.dataset.p);b.style.left=x/D+'px';b.style.top=(y/D-15)+'px'}}
function size(){
  D=Math.min(devicePixelRatio||1,2);const b=$('stage').getBoundingClientRect(),w=Math.round(b.width*D),h=Math.round(b.height*D);if(w===W&&h===H||!w)return;
  W=w;H=h;for(const c of[base,fx]){c.width=W;c.height=H}FY=Math.min(.44,Math.max(.33,($('board').offsetHeight+(W/D<620?30:104))*D/H));cur=scene(paint);bc.drawImage(cur,0,0);place();
}
function mini(){const c=$('mini'),w=760,h=520;c.width=w;c.height=h;c.getContext('2d').drawImage(scene(paint,w,h,.3,1.4,true),0,0)}
function setPaint(t){paint=t;cur=scene(paint);bc.drawImage(cur,0,0);mini()}
function football(c,x,y,z,a){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#ff5636';c.beginPath();c.moveTo(-19*z,0);c.quadraticCurveTo(0,-22*z,19*z,0);c.quadraticCurveTo(0,22*z,-19*z,0);c.fill();c.strokeStyle='#fff';c.lineWidth=2.4*z;c.beginPath();c.moveTo(-7*z,0);c.lineTo(7*z,0);for(const i of[-5,0,5]){c.moveTo(i*z,-3.5*z);c.lineTo(i*z,3.5*z)}c.stroke();c.restore()}
const arc=(a,b,t,l)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*l];
function frame(t){
  if(scrollY<innerHeight&&!document.hidden&&W){
    fc.clearRect(0,0,W,H);const q=qb();
    if(flash>0){flash--;fc.fillStyle='#fff';for(let i=0;i<8;i++){fc.beginPath();fc.arc(Math.random()*W,H*FY*(.36+Math.random()*.55),(1+Math.random()*4)*D,0,7);fc.fill()}}
    for(const k in SP){const[x,y]=spot(k),z=D*SP[k][1]*1.6;fc.fillStyle='rgba(5,9,40,.45)';fc.beginPath();fc.ellipse(x+6*z,y+3*z,24*z,8*z,0,0,7);fc.fill();fc.fillStyle='#fff';fc.beginPath();fc.ellipse(x,y,22*z,8*z,0,0,7);fc.fill();fc.fillRect(x-1.5*z,y-20*z,3*z,20*z)}
    if(!ball&&aimed){const e=spot(aimed),n=26,off=still?0:(t/900)%1;fc.fillStyle='#fff';for(let i=0;i<n;i++){const k=(i+off)/n,[x,y]=arc(q,e,k,H*.07);if(k<.06||k>.96)continue;fc.beginPath();fc.arc(x,y,(4.4-2.4*k)*D,0,7);fc.fill()}}
    if(ball){const k=Math.min(1,(t-ball.t)/ball.ms),[x,y]=arc(q,ball.to,k,H*.15);football(fc,x,y,D*(1.25-.6*k),t/70);if(k>=1){const f=ball.end;ball=null;f()}}
    else{fc.fillStyle='rgba(5,9,40,.4)';fc.beginPath();fc.ellipse(q[0],q[1]+17*D,26*D,6*D,0,0,7);fc.fill();football(fc,q[0],q[1],D*1.35,-.25+(still?0:Math.sin(t/260)*.09))}
  }
  requestAnimationFrame(frame);
}
function throwTo(to,end){if(ball)return;S.throws++;lastMove=Date.now();if(still){end();return}ball={to,t:performance.now(),ms:850,end}}
function pick(k){
  const el=$(k),key=k==='work'?'workc':k,go=()=>{sawCh.add(k);say(key,true);flash=still?0:26;next();setTimeout(()=>jump(el),still?0:650)};
  if(SP[k]){aimed=k;mark()}if(scrollY<innerHeight*.5&&SP[k])throwTo(spot(k),go);else{sawCh.add(k);say(key,true);next();jump(el)}
}
function next(){aimed=mainCh.find(x=>!sawCh.has(x))||mainCh.find(x=>gotCh(x)<4)||null;mark();if(got.size<20)$('ask').textContent=aimed?'Your ball again. Pick your next one.':'Throw it anywhere, or open the game plan.'}
function mark(){for(const b of document.querySelectorAll('.rc')){const k=b.dataset.p,n=gotCh(k);b.classList.toggle('aim',k===aimed);b.querySelector('span').textContent=n?(n===4?'all 4 played':`${n} of 4 played`):CH[k].sub}}
for(const b of document.querySelectorAll('.rc')){b.onclick=e=>{e.stopPropagation();pick(b.dataset.p)};b.onpointerenter=b.onfocus=()=>{if(!ball){aimed=b.dataset.p;mark()}}}
$('stage').onclick=e=>{if(e.target.closest('button,#board'))return;const r=$('stage').getBoundingClientRect(),y=Math.max((e.clientY-r.top)*D,H*(FY+.03));throwTo([(e.clientX-r.left)*D,y],()=>{S.miss++;say(S.miss>1?'miss2':'miss',true)})};

/* ---------- signals ---------- */
let quiet=0,lastMove=Date.now(),ls=[];const onSee={};
function jump(el){quiet=Date.now()+1300;el.scrollIntoView({behavior:still||Math.abs(el.getBoundingClientRect().top)>innerHeight*3?'instant':'smooth',block:'start'})}
$('skip').onclick=()=>jump($('box'));$('again').onclick=()=>jump($('stage'));
addEventListener('scroll',()=>{const t=Date.now();lastMove=t;if(t>quiet){ls.push([t,scrollY]);ls=ls.filter(a=>t-a[0]<700);if(scrollY-ls[0][1]>innerHeight*2.4)say('fast')}else ls=[]},{passive:true});
const spy=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting||scrollY<40)continue;const s=e.target,c=s.dataset.ch,k=s.dataset.see;
  if(c){const t=Date.now();setTimeout(()=>{if(Math.abs(s.getBoundingClientRect().top)<innerHeight&&!sawCh.has(c)){sawCh.add(c);next();say(c==='work'?'workc':c)}},t<quiet?1400:0)}
  if(k){setTimeout(()=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.7&&r.bottom>innerHeight*.3){(onSee[k]||(()=>{}))();say(['how','box','report'].includes(k)?k:'s_'+k)}},Date.now()<quiet?1000:250)}}},{rootMargin:'-30% 0px -30% 0px'});
for(const s of document.querySelectorAll('[data-ch],[data-see]'))spy.observe(s);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&secs()>5){lastMove=Date.now();say('left',true)}});
for(const e of['keydown','pointerdown','pointermove'])addEventListener(e,()=>lastMove=Date.now(),{passive:true});
setInterval(()=>{if(document.hidden)return;const i=(Date.now()-lastMove)/1000;if(!sawCh.size&&scrollY<200){if(i>11&&secs()>14)say('clock')}else if(i>40)say('idle2');else if(i>18)say('idle')},1000);

/* ---------- kickoff ---------- */
stops();mark();fitBooth();size();mini();requestAnimationFrame(frame);
const h=new Date().getHours(),we=[0,6].includes(new Date().getDay());say('hi');
setTimeout(()=>{if(!sawCh.size)say(S.li?'li':h>=22||h<4?'late':h<8?'early':we?'wkend':h<17?'work':'eve')},7000);
const boot=()=>{fitBooth();W=0;size();mini()};document.fonts.load('900 80px "Saira Extra Condensed"').then(boot,boot);
let rs;const fit=new ResizeObserver(()=>{clearTimeout(rs);rs=setTimeout(()=>{fitBooth();size()},120)});fit.observe($('stage'));
return{$,S,still,phone,secs,make,rng,tabs,say,gain,bonus,xp,XP,got,sawCh,PLAN,setPaint,football,jump,onSee,hooks,hist};
})();
