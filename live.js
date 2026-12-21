(()=>{
const room=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000),seats=[null,null,null],clients=new Set()
let seq=0,ready='جاري الاتصال…'
function status(){let x=document.getElementById('online');if(x)x.textContent=ready+'　'+seats.map((c,k)=>(k+1)+(c?' ✓':' …')).join('　')}
function send(c){
let r=votes[order[i]],turn=page===22?r.indexOf(2):-1
if(c.open)c.send({seq,names,k:seats.indexOf(c),taken:seats.map(Boolean),turn,num:page===22?i+1:0,allowed:page===22&&turn<0?[0,1,2].filter(j=>r[j]===-1):[]})
}
function broadcast(){status();clients.forEach(send)}
function sync(){seq++;broadcast()}
const og=game,os=show
game=function(){og();sync()}
show=function(p){os(p);if(p!==22)sync()
if(p===21){m.querySelector('p').textContent='أول فريق يضغط يجاوب. لو غلط، الفرصة للباقيين. الإجابة الصح بنقطة.'
m.insertAdjacentHTML('afterbegin','<div class="row"><img style="height:23vh" src="'+parent.qrImage+'"><div>كود الجولة　<strong dir="ltr" style="font-size:1.7em">'+room+'</strong><br><small id="online"></small>　<button id="release" style="font-size:.65em">فصل الأجهزة</button></div></div>')
document.getElementById('release').onclick=()=>{if(confirm('فصل الأجهزة كلها؟')){seats.fill(null);sync()}}
m.querySelectorAll('input').forEach(x=>x.addEventListener('change',broadcast));status()}}
if(!parent.Peer){ready='تعذّر تحميل الاتصال. أعد تحميل الصفحة';return}
const peer=new parent.Peer(parent.prefixId+room)
peer.on('open',()=>{ready='جاهز';status()})
peer.on('disconnected',()=>{ready='إعادة الاتصال…';status();if(!peer.destroyed)peer.reconnect()})
peer.on('error',e=>{if(e.type!=='webrtc'){ready='راجع الاتصال وأعد تحميل الصفحة';status()}})
peer.on('connection',c=>{
c.on('open',()=>{clients.add(c);send(c)})
function leave(){clients.delete(c);let k=seats.indexOf(c);if(k>=0)seats[k]=null;broadcast()}
c.on('close',leave);c.on('error',leave)
c.on('data',d=>{if(!clients.has(c)||!d)return
let k=seats.indexOf(c)
if(k<0&&[0,1,2].includes(d.join)&&!seats[d.join]){seats[d.join]=c;broadcast();return}
if(k>=0&&page===22&&d.buzz===seq&&votes[order[i]][k]===-1&&!votes[order[i]].includes(2)){act(k);return}
send(c)})
})
})()