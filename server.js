// VEER ROYAL WAR - lightweight real-player WebSocket prototype server
// Run: npm install && npm start
const WebSocket = require('ws');
const http = require('http');
const server = http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/plain'});res.end('VEER ROYAL WAR server is online. Open public/index.html in a browser.')});
const wss = new WebSocket.Server({server});
const players = new Map();
let zone = 100;
const colors=[0x2b9acb,0xd29b3d,0x54a66a,0xb66ed1,0xc75a5a,0x65a9c8];
function send(ws,data){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(data))}
function broadcast(data){const s=JSON.stringify(data);for(const p of players.values())if(p.ws.readyState===WebSocket.OPEN)p.ws.send(s)}
function snapshot(){return {type:'state',zone,players:[...players.values()].map(({ws,...p})=>p)}}
wss.on('connection',ws=>{
 let id=null;
 ws.on('message',raw=>{
  let m;try{m=JSON.parse(raw)}catch{return}
  if(m.type==='join'){
   if(id)return;
   id=Math.random().toString(36).slice(2,10);
   players.set(id,{id,name:String(m.name||'Player').slice(0,16),x:(Math.random()-.5)*14,z:(Math.random()-.5)*14,yaw:0,color:colors[Math.floor(Math.random()*colors.length)],ws,last:Date.now()});
   send(ws,{type:'welcome',id});
   broadcast({type:'event',text:players.get(id).name+' joined the island'});
   send(ws,snapshot());broadcast(snapshot());
  }else if(!id||!players.has(id))return;
  else if(m.type==='move'){
   const p=players.get(id);const x=Number(m.x),z=Number(m.z),yaw=Number(m.yaw);
   if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(yaw))return;
   // Basic server-side bounds and movement sanity clamp.
   const now=Date.now(),dt=Math.min(0.25,(now-p.last)/1000),maxStep=10*dt+1.2;
   const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),scale=d>maxStep?maxStep/d:1;
   p.x=Math.max(-100,Math.min(100,p.x+dx*scale));p.z=Math.max(-100,Math.min(100,p.z+dz*scale));p.yaw=yaw;p.last=now;
  }else if(m.type==='tag'){
   // Non-graphic arcade tag event: no weapon simulation or injury depiction.
   const p=players.get(id);broadcast({type:'event',text:p.name+' launched an energy tag orb'});
  }else if(m.type==='dash'){
   const p=players.get(id);broadcast({type:'event',text:p.name+' used a dash'});
  }
 });
 ws.on('close',()=>{if(id&&players.has(id)){const name=players.get(id).name;players.delete(id);broadcast({type:'event',text:name+' left the island'});broadcast(snapshot())}});
});
setInterval(()=>{zone=Math.max(25,zone-0.05);broadcast(snapshot())},1000);
const PORT=process.env.PORT||8080;
server.listen(PORT,()=>console.log(`VEER ROYAL WAR server listening on port ${PORT}`));
