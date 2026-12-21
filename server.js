const ips=Object.values(require('os').networkInterfaces()).flat().filter(x=>!x.internal&&x.family==='IPv4').map(x=>x.address)
const ip=ips.includes(process.argv[2])?process.argv[2]:ips[0]
if(!ip)throw Error('Connect to Wi-Fi first')
const url='http://'+ip+':8791/'
const qr=require('qrcode').toBuffer(url)
console.log('Host http://127.0.0.1:8791/host','Teams',url,'Available interfaces:',ips)
const http=require('http'),fs=require('fs'),id=()=>require('crypto').randomUUID()
const seats=[null,null,null],key=id()
let state={names:['فريق ١','فريق ٢','فريق ٣'],allowed:[],turn:-1,seq:0,num:0},epoch=id()
const read=f=>fs.readFileSync(__dirname+'/'+f)
const host=read('Camp.html').toString().replaceAll('\r','').replace('show(0)\n</script>',read('host.js').toString().replace('HOSTKEY',key)+'\nshow(0)\n</script>').replaceAll('يرفع إيده','يضغط الزر').replace('مين رفع إيده الأول؟','مين هيضغط الأول؟')
http.createServer((req,res)=>{
let u=req.url,local=req.socket.remoteAddress==='127.0.0.1'&&req.headers.host==='127.0.0.1:8791'
function send(v,t='application/json'){res.writeHead(200,{'Content-Type':t,'Cache-Control':'no-store'});res.end(t==='application/json'?JSON.stringify(v):v)}
if(u==='/')return send(read('phone.html'),'text/html; charset=utf-8')
if(local&&u==='/host')return send(host,'text/html; charset=utf-8')
if(local&&u==='/QR.png')return qr.then(data=>send(data,'image/png'))
if(req.method!=='POST'||req.headers['content-type']!=='application/json'){res.writeHead(404);return res.end()}
let b='';req.on('data',x=>{b+=x;if(b.length>3000)req.destroy()})
req.on('end',()=>{try{
let d=JSON.parse(b),admin=local&&d.key===key,token=d.token,k=token?seats.indexOf(token):-1
if(admin&&u==='/sync'&&d.seq>state.seq){state=d;delete state.key;epoch=id()}
if(admin&&u==='/reset')seats.fill(null)
if(u==='/join'&&k<0&&[0,1,2].includes(d.k)&&!seats[d.k]){k=d.k;token=seats[k]=id()}
if(u==='/buzz'&&k>=0&&d.epoch===epoch&&state.turn===-1&&state.allowed.includes(k))state.turn=k
send({...state,epoch,k,token:k>=0?token:null,taken:seats.map(Boolean)})
}catch{send({})}})
}).listen(8791,'0.0.0.0')


