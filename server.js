const express=require('express');
const http=require('http');
const WebSocket=require('ws');
const app=express();
app.use(express.static('./'));
const server=http.createServer(app);
const wss=new WebSocket.Server({server});
wss.on('connection',ws=>{
 ws.on('message',msg=>{
  wss.clients.forEach(c=>{if(c.readyState===WebSocket.OPEN)c.send(msg.toString())})
 })
});
server.listen(process.env.PORT||3000);