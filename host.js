let seq=Date.now(),request=(url,obj={})=>fetch('/'+url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...obj,key:'HOSTKEY'})}).then(r=>r.json())
const oldGame=game,oldShow=show
function sync(){
let r=votes[order[i]],turn=r.indexOf(2)
request('sync',{seq:++seq,names,turn:page===22?turn:-1,num:page===22?i+1:0,allowed:page===22&&turn<0?[0,1,2].filter(k=>r[k]===-1):[]})
}
game=function(){oldGame();sync()}
show=function(p){oldShow(p);if(p!==22)sync()
if(p===21){m.insertAdjacentHTML('afterbegin','<div class="row"><img width="190" src="/QR.png"><div>جهاز واحد لكل فريق <div id="count"></div><button onclick="if(confirm(\'فصل الأجهزة الثلاثة؟\'))request(\'reset\')">فصل الأجهزة</button></div></div>');m.querySelectorAll('input').forEach(el=>el.addEventListener('change',sync))}
}
setInterval(async()=>{if(![21,22].includes(page))return
try{let d=await request('status');if(d.seq!==seq)return
if(page===21)document.getElementById('count').textContent=d.taken.map((v,k)=>(k+1)+(v?' ✓':' …')).join('　')
if(page===22&&d.turn>=0&&!votes[order[i]].includes(2))act(d.turn)
}catch{}},175)
