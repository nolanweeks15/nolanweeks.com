/* Trade Lab: the trade table, the mixing desk, the releases and the two phones. */
{
const{$,S,still,make,rng,tabs,say,gain,onSee}=G;
/* ---------- the trade table ---------- */
const FN='Deuce Marcus Trey Cole Rashad Dez Beau Kip Jalen Tank Wes Omari Finn Davion Hank Silas Ty Andre Boone Curtis Malik Zeke Preston Lamont Jonah Rico Gus'.split(' '),LN='Calloway Tillery Vandermeer Bexley Pennant Whitlock Stanfill Oduya Moorcroft Delacroix Haverty Buckner Castellano Speight Brubaker Mercado Nakamura Fontaine Quillen Vale Overstreet Lindqvist Gage Sykes Threet Balfour'.split(' ');
const nameOf=k=>{const n=FN[k%27]+' '+LN[(k*7+Math.floor(k/27)*3)%26];return START.some(p=>p.n===n)?FN[k%27]+' Pemberton':n};
/* how each one sees players and deals: multipliers on value, and habits */
const TR={ricky:{star:1.15},pam:{hurt:.55},hoarder:{body:14},andy:{pts:0},kevin:{star:1.12,young:1.1},brad:{hot:1.25,cold:.9},mike:{own:1.35},grandpa:{old:1.25,young:.8},homer:{home:1.3},dan:{young:1.3,old:.65},steve:{pts:2,val:.4},tony:{mood:1},lawyer:{edge:-8},wendy:{body:-14},chad:{young:1.2,hot:1.15,old:.8},
 shark:{edge:-12},vinny:{edge:-6,need:1},ivan:{need:1},duchess:{star:1.25,depth:.65},coach:{RB:1.22,WR:.78},quinn:{pts:2,need:1},writer:{star:1.2,own:1.12},commish:{fair:1},champ:{need:1,edge:-3},algo:{need:1,edge:-8},podcaster:{young:1.25,old:.6},inlaw:{old:1.2,QB:1.2,edge:-6}};
const slots=[['QB'],['RB'],['RB'],['WR'],['WR'],['TE'],['RB','WR','TE']],WAIV={QB:13,RB:6,WR:6,TE:5};
const pl=(n,pos,v,age,x={})=>({n,pos,v,age,pts:Math.round((pos==='QB'?13+v*.13:5+v*.16)*10)/10*(x.hurt?.8:1),...x});
const START=[pl('Marcus Tillery','WR',81,24,{hot:1}),pl('Finn Castellano','WR',66,27),pl('Omari Buckner','WR',55,22,{home:1}),pl('Hank Brubaker','WR',44,31),pl('Kip Oduya','RB',33,28),pl('Ty Nakamura','RB',21,23),pl('Preston Gage','QB',42,33),pl('Wes Haverty','TE',30,26)];
let MINE=[...START];const SQ=[];
function squad(i){if(SQ[i])return SQ[i];const r=rng(97+i*131),j=v=>Math.round(v+(r()-.5)*12),base=[['RB',77],['RB',63],['RB',50],['RB',41],['WR',36],['WR',25],['QB',38],['TE',29]];
  return SQ[i]=base.map(([p,v],k)=>pl(nameOf(i*8+k),p,j(v),21+Math.floor(r()*12),r()<.18?{hot:1}:r()<.16?{hurt:1}:r()<.14?{home:1}:{}))}
const lineup=t=>{const u=new Set();let s=0;for(const sl of slots){let b=null;for(const p of t)if(!u.has(p)&&sl.includes(p.pos)&&(!b||p.pts>b.pts))b=p;const w=Math.max(...sl.map(x=>WAIV[x]));if(b&&b.pts>w){u.add(b);s+=b.pts}else s+=w}return s};
let ri=0,them=[],mad={},give=new Set(),get=new Set(),mood=1,over=false;
function seesV(p,t,own){let m=1;if(p.v>=62)m*=t.star||1;if(p.v<40)m*=t.depth||1;if(p.age<=24)m*=t.young||1;if(p.age>=29)m*=t.old||1;if(p.hot)m*=t.hot||1;else if(t.cold)m*=t.cold;if(p.hurt)m*=t.hurt||1;if(p.home)m*=t.home||1;m*=t[p.pos]||1;if(own)m*=t.own||1;return p.v*m}
function judge(g,h,at=ri,them=squad(at),b0=lineup(them),m0=lineup(MINE)){ // g: what you give them, h: what you take
  const t=TR[CAST[at].id],r=g.reduce((a,p)=>a+seesV(p,t),0),o=h.reduce((a,p)=>a+seesV(p,t,1),0),pB=(lineup(them.filter(p=>!h.includes(p)).concat(g))-b0)/b0*100,my=lineup(MINE.filter(p=>!g.includes(p)).concat(h))-m0;
  if(!g.length||!h.length)return{my,pct:null};
  const edge=Math.max(-60,Math.min(60,(r/o-1)*100)),ex=g.length-h.length;
  let z=-.5+.09*edge*(t.val||1)+(pB<0?.6:.35)*pB*(t.pts??1)+(t.edge||0)*.09+ex*(t.body||(ex>0?-3:0))*.09;
  if(t.mood)z+=mood;if(t.need&&pB<0)z-=3;if(t.fair)z=1.6-Math.abs(edge)*.11;
  const why=Math.max(0,Math.min(1,Math.max((r-o)/3,pB/.5)));
  return{my,pct:Math.max(3,Math.min(97,100/(1+Math.exp(-z))*(.6+.4*why))),edge,pts:pB*b0/100};
}
const word=p=>p>=65?'Likely':p>=50?'Good chance':p>=40?'Coin flip':p>=20?'Tough ask':'Unlikely',sg=x=>(x>=0?'+':'−')+Math.abs(x).toFixed(1);
function face(el,i,happy){el.style.backgroundPosition=`${i%9/8*100}% ${(Math.floor(i/9)+(happy?3:0))/5*100}%`}
function roster(box,title,list,set){box.textContent='';box.append(make('h4','',title));for(const p of list){const b=make('button'),d=make('span');b.setAttribute('aria-pressed',set.has(p));d.append(document.createTextNode(p.n),make('br'),make('small','',[p.pts.toFixed(1)+' a week','age '+p.age,p.hot?'hot':p.hurt?'hurt':p.home?'local kid':''].filter(Boolean).join(', ')));b.append(make('b','',p.pos),d,make('i','',p.v));
  b.onclick=()=>{if(over)reset();set.has(p)?set.delete(p):set.size<3&&set.add(p);draw()};box.append(b)}}
function draw(){
  roster($('mine'),'You give',MINE,give);roster($('theirs'),'You get',them,get);const j=judge([...give],[...get]);$('why').textContent='';$('send').disabled=j.pct==null||over||mad[ri]>2;
  $('ym').style.width=(j.pct||0)+'%';$('yes').textContent=j.pct==null?(give.size||get.size?'Now the other side':'Pick a player from each side'):`${Math.round(j.pct)}%: ${word(j.pct)}`;
  if(j.pct!=null)for(const[a,b]of[['Your lineup, a week',sg(j.my)],['Their lineup, a week',sg(j.pts)],['Value, in their eyes',(j.edge>=0?'+':'−')+Math.abs(Math.round(j.edge))+'%']])$('why').append(make('dt','',a),make('dd','',b));
}
const pickQ=a=>a[Math.floor(Math.random()*a.length)];
function reset(){give.clear();get.clear();over=false}
function rival(i,talk){ri=i;const c=CAST[i];them=squad(i);reset();mood=Math.random()<.5?1.2:-1.4;[...$('yard').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));face($('rf'),i);$('rn').textContent=c.n;$('rq').textContent=c.q;$('rb').textContent=pickQ(c.i);$('tst').textContent=mad[i]>2?`${c.n} has stopped answering you.`:S.trades?'Your team remembers every trade you make.':'Your team is stacked at receiver and thin at running back.';draw();if(talk&&c.t>2)say('rival')}
CAST.forEach((c,i)=>{const b=make('button'),f=make('span','face');face(f,i);b.append(f);b.setAttribute('aria-label',c.n);b.title=c.n;b.onclick=()=>rival(i,true);$('yard').append(b)});
$('send').onclick=()=>{const g=[...give],h=[...get],j=judge(g,h),c=CAST[ri],ok=Math.random()*100<j.pct;face($('rf'),ri,ok);$('rb').textContent=pickQ(ok?c.y:c.x);
  if(ok){S.trades++;const w=j.my>0;if(w&&j.my>S.bestTrade)S.bestTrade=j.my;MINE=MINE.filter(p=>!g.includes(p)).concat(h);SQ[ri]=them=them.filter(p=>!h.includes(p)).concat(g);reset();draw();$('tst').textContent=w?`Deal. Your team just got ${j.my.toFixed(1)} points a week better.`:`They said yes, and you got ${Math.abs(j.my).toFixed(1)} points a week worse. That should worry you.`;$('yes').textContent='They said yes';w?gain('trade','yes'):say('badyes',true);$('top3').textContent='';odds()}
  else{mad[ri]=(mad[ri]||0)+1;const l=3-mad[ri];$('yes').textContent='They said no';$('send').disabled=true;over=true;$('tst').textContent=l>0?`They will hear ${l} more offer${l>1?'s':''} from you.`:'That was their last nerve. They have stopped answering.';say('no',true)}};
const combos=a=>{const o=a.map(x=>[x]);a.forEach((x,i)=>a.slice(i+1).forEach(y=>o.push([x,y])));return o};
function search(at){const T=squad(at),A=combos(MINE),B=combos(T),b0=lineup(T),m0=lineup(MINE);let best=null,n=0;for(const g of A)for(const h of B){n++;const j=judge(g,h,at,T,b0,m0);if(j.my<=0)continue;const s=j.pct/100*j.my;if(!best||s>best.s)best={s,g,h,j,at}}return{best,n}}
function load(b){reset();b.g.forEach(p=>give.add(p));b.h.forEach(p=>get.add(p));face($('rf'),ri);draw()}
$('find').onclick=()=>{const{best,n}=search(ri);if(!best){reset();draw();$('tst').textContent=`Checked ${n.toLocaleString('en')} trades. Nothing helps you that ${CAST[ri].n} would ever take.`;return}load(best);$('tst').textContent=`Checked ${n.toLocaleString('en')} trades and picked the best mix of helping you and getting a yes. The app calls this Make It Work.`;say('find')};
$('shop').onclick=()=>{let i=0,tot=0;const all=[];$('shop').disabled=true;say('shop',true);(function f(){const{best,n}=search(i);tot+=n;if(best&&!(mad[i]>2))all.push(best);$('shopn').textContent=`${tot.toLocaleString('en')} trades checked`;[...$('yard').children].forEach((b,k)=>b.classList.toggle('scan',k===i));if(++i<CAST.length){setTimeout(f,still?0:30);return}
  [...$('yard').children].forEach(b=>b.classList.remove('scan'));$('shop').disabled=false;$('top3').textContent='';all.sort((a,b)=>b.s-a.s).slice(0,3).forEach(b=>{const x=make('button'),fc=make('span','face'),d=make('span');face(fc,b.at);d.append(make('b','',CAST[b.at].n),make('small','',`${b.g.map(p=>p.n).join(' and ')} for ${b.h.map(p=>p.n).join(' and ')}`),make('small','',`${sg(b.j.my)} points a week, ${Math.round(b.j.pct)}% chance`));x.append(fc,d);x.onclick=()=>{rival(b.at);load(b);$('yard').scrollIntoView({block:'start',behavior:still?'instant':'smooth'})};$('top3').append(x)})})()};

/* ---------- the season: 12 teams, 14 weeks, 6 make the playoffs ---------- */
const REST=[9,7,5,4,2,1,-1,-3,-4,-6,-8],SD=23,b00=lineup(START);
function sim(me,N,seed,watch){const r=rng(seed),nd=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(6.2832*r()),st=[me,...REST.map(x=>b00+x)],ord=[...Array(12).keys()],wins=Array(15).fill(0);let po=0,ti=0,out=null;
  for(let q=0;q<N;q++){const w=Array(12).fill(0),pf=Array(12).fill(0),log=[];let a=ord.slice();
    for(let k=0;k<14;k++){const s=st.map(x=>x+SD*nd());for(let m=0;m<6;m++){const x=a[m],y=a[11-m],t=s[x]>s[y]?x:y;w[t]++;pf[x]+=s[x];pf[y]+=s[y];if(watch&&(x===0||y===0)){const o=x||y;log.push([s[0]>s[o],s[0],s[o]])}}a=[a[0],a[11],...a.slice(1,11)]}
    wins[w[0]]++;const sd=ord.slice().sort((x,y)=>w[y]-w[x]||pf[y]-pf[x]),rk=sd.indexOf(0);if(rk<6)po++;const g=(x,y)=>st[x]+SD*nd()>st[y]+SD*nd()?x:y;
    const q1=g(sd[2],sd[5]),q2=g(sd[3],sd[4]),s1=g(sd[0],q2),s2=g(sd[1],q1),c=g(s1,s2);if(c===0)ti++;if(watch)out={log,rk,w:w[0],q:[q1,q2].includes(0)||rk<2,s:[s1,s2].includes(0),c:c===0}}
  return{po:po/N*100,ti:ti/N*100,wins:wins.map(x=>x/N*100),out}}
const base=sim(b00,3000,77);
function odds(){const s=sim(lineup(MINE),3000,77),mx=Math.max(...base.wins,...s.wins),f=x=>Math.round(x);$('oT').textContent=f(s.ti)+'%';$('oP').textContent=f(s.po)+'%';$('oG').textContent=S.trades?sg(lineup(MINE)-b00):'0';
  $('hist').innerHTML=s.wins.map((v,i)=>`<div title="${i} wins: ${v.toFixed(1)}%"><i style="height:${v/mx*100}%"></i><s style="height:${base.wins[i]/mx*100}%"></s><span>${i}</span></div>`).join('');
  $('oS').textContent=S.trades?`You started at ${f(base.ti)}% to win it all. ${s.ti>base.ti+.5?`Get to ${f(base.ti)*2}% for an extra point.`:'Somehow you have not improved it.'}`:`3,000 seasons played out before you made a single trade.`;
  if(S.trades){S.odds=s.ti/base.ti;S.oddsA=f(base.ti);S.oddsB=f(s.ti)}if(f(s.ti)>=f(base.ti)*2){$('oS').textContent=`Doubled. ${f(base.ti)}% to ${f(s.ti)}%, and nobody in this league will ever trust you again.`;G.bonus('season','season')}}
let pl2=0;$('psea').onclick=()=>{clearTimeout(pl2);const{out}=sim(lineup(MINE),1,1+Math.floor(Math.random()*2e9),true),u=$('sea');u.textContent='';$('seat').textContent='';let i=0;(function f(){if(i<14){const[wn,a,b]=out.log[i],x=make('div',wn?'w':'');x.append(make('b','',wn?'W':'L'),make('span','',`${Math.round(a)}-${Math.round(b)}`));u.append(x);i++;pl2=setTimeout(f,still?0:130);return}
  $('seat').textContent=`${out.w} and ${14-out.w}. `+(out.rk>5?`You finished ${['7th','8th','9th','10th','11th','12th'][out.rk-6]} and missed the playoffs. There is always next season.`:out.c?'You won the whole thing. Print the shirt.':out.s?'You lost in the final. Nobody remembers second, except you, forever.':out.q?'You went out in the semifinal.':'You made the playoffs and lost in the first round.');if(out.c)say('champ',true)})()};
$('fresh').onclick=()=>{MINE=[...START];SQ.length=0;mad={};S.trades=0;$('sea').textContent=$('seat').textContent=$('top3').textContent='';rival(ri);odds()};
odds();
rival(0);

/* ---------- the mixing desk ---------- */
const EX=[62,58,65,60,55,63,59,61],KIND=[0,1,2,1,0,2,1,0],FM=['1 point a catch','Half a point','Nothing'];let fmt=0,ev=[...EX],b0=0;const F=[];
const wgt=i=>[1,.6,.3][Math.abs(KIND[i]-fmt)],mix=v=>{let a=0,w=0;v.forEach((x,i)=>{a+=x*wgt(i);w+=wgt(i)});return a/w};
EX.forEach((x,i)=>{const l=make('label'),o=make('output','',x),r=make('input'),d=make('i');r.type='range';r.min=0;r.max=100;r.value=x;r.id='ex'+i;r.setAttribute('aria-label','Expert '+(i+1));r.oninput=()=>{ev[i]=+r.value;desk();if(Math.abs(ev[i]-EX[i])>30)gain('blend',G.got.has('blend')?null:'blend')};l.append(o,r,d,make('span','',i+1));$('fad').append(l);F.push([o,r,d])});
function desk(){const v=mix(ev),b=mix(EX);$('bv').textContent=v.toFixed(1);F.forEach(([o,r,d],i)=>{o.textContent=ev[i];d.style.setProperty('--w',4+wgt(i)*10+'px')});const far=ev.map((x,i)=>Math.abs(x-EX[i])),m=Math.max(...far),k=far.indexOf(m);$('bs').textContent=m<8?'Everyone more or less agrees.':`Expert ${k+1} moved ${m} points. The answer moved ${Math.abs(v-b).toFixed(1)}.`}
tabs($('fmt'),FM,i=>{fmt=i;desk()});$('bre').onclick=()=>{ev=[...EX];F.forEach((f,i)=>f[1].value=EX[i]);desk()};desk();

/* ---------- the releases ---------- */
const d0=Date.UTC(2026,8,25),DAY=864e5,N=94,byDay=Array.from({length:N},()=>[]);for(const r of REL)byDay[(Date.parse(r[1])-d0)/DAY].push(r);
const max=Math.max(...byDay.map(d=>d.length)),nice=i=>new Date(d0+i*DAY).toLocaleDateString('en',{month:'long',day:'numeric',timeZone:'UTC'});
$('bars').innerHTML=byDay.map(d=>`<i style="--h:${d.length/max*100}%"></i>`).join('');const bs=[...$('bars').children];$('rr').max=N-1;
let cd=-1,looked=new Set();
function dayTo(i,quiet){i=Math.max(0,Math.min(N-1,i));if(i===cd)return;bs[cd]&&bs[cd].classList.remove('on');cd=i;bs[i].classList.add('on');$('rr').value=i;const n=byDay[i].length,tot=byDay.slice(0,i+1).reduce((a,d)=>a+d.length,0);
  $('rd').textContent=`${nice(i)}: ${n||'no'} release${n===1?'':'s'}, ${tot} so far`;const u=$('rels');u.textContent='';if(!n)u.append(make('li','','A day off. They exist.'));for(const r of quiet?byDay[i].slice(0,2):byDay[i]){const li=make('li');li.append(make('b','',r[2]),make('span','',r[3]));u.append(li)}
  if(!quiet&&n){looked.add(i);if(looked.size>3)gain('log',G.got.has('log')?null:'log')}}
const at=e=>{const r=$('bars').getBoundingClientRect();dayTo(Math.floor((e.clientX-r.left)/r.width*N))};$('bars').onpointerdown=at;$('bars').onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)at(e)};
$('rr').oninput=()=>dayTo(+$('rr').value);dayTo(13);looked.clear();
for(const[t,v]of[['The arcade','2.1.0.0'],['Make It Work','3.8.0.0'],['Values update themselves','3.14.1.0'],['Faster loading','3.17.0.1'],['Version 4','4.0.0.0'],['Track record','4.0.2.0'],['Draft assistant','4.0.34.0']]){const r=REL.find(x=>x[0]===v);if(!r)continue;const b=make('button','',t);b.onclick=()=>dayTo((Date.parse(r[1])-d0)/DAY);$('big9').append(b)}
let pt=0;$('rp').onclick=()=>{clearInterval(pt);if($('rp').textContent==='Stop'){$('rp').textContent='Play the season';return}$('rp').textContent='Stop';let i=0;pt=setInterval(()=>{dayTo(i,true);if(++i>=N){clearInterval(pt);$('rp').textContent='Play it again';gain('log','log')}},still?20:110)};
$('alld').ontoggle=()=>{if(!$('allt').rows.length)for(const r of REL){const tr=$('allt').insertRow();tr.insertCell().textContent=r[0];tr.insertCell().textContent=nice((Date.parse(r[1])-d0)/DAY);tr.insertCell().textContent=r[2]}gain('log',null)};

/* ---------- two phones ---------- */
const TOUR=[['Home','app-home','Your season in one sentence, before you ask for it.'],['One trade, six ways','app-lens','The same deal judged by season points, playoff weeks and more, so you can see where it wins.'],['Weekly rankings','app-rankings','Who to start, in tiers, with your own players marked.'],['Playoff odds','app-playoffs','Where you will land, who you would face, and your chance at the title.'],['League Wrapped','app-wrapped','An awards show for your whole league, made from the season you just played.'],['FORGE','app-lab','My own projection model. It is still in testing, and the app says so everywhere it appears.']];
const show=i=>{$('ti').src='img/'+TOUR[i][1]+'.webp';$('ti').alt='Trade Lab screen: '+TOUR[i][0];$('tx').textContent=TOUR[i][2]};tabs($('tt'),TOUR.map(t=>t[0]),show);show(0);
let rf=0;$('rg').onclick=()=>{cancelAnimationFrame(rf);const im=['pa','pb'].map(k=>{const s=$(k);s.querySelector('img')?.remove();return s}),T=[5.7,3],o=[$('ta'),$('tb2')],t0=performance.now();$('rv').textContent='';$('rg').disabled=true;
  (function f(t){const s=Math.max(0,(t-t0)/1000);im.forEach((b,i)=>{o[i].textContent=Math.min(s,T[i]).toFixed(1);if(s>=T[i]&&!b.querySelector('img')){const g=make('img');g.src='img/app-home.webp';g.alt='Trade Lab home screen';b.append(g)}});if(s<5.75)rf=requestAnimationFrame(f);else{$('rg').disabled=false;$('rg').textContent='Race them again';$('rv').textContent='5.7 seconds down to 3.0 on a slow phone. The page also stopped jumping around while it loaded.';gain('race','race')}})(t0)};
}
