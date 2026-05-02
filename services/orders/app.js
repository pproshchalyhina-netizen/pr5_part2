
const express=require('express');
const fetch = (...args)=>import('node-fetch').then(({default:fetch})=>fetch(...args));
const app=express();
app.use(express.json());

let orders=[];

app.get('/health',(req,res)=>res.json({status:'ok'}));

app.post('/orders', async (req,res)=>{
  const order={id:Date.now().toString(),...req.body};
  orders.push(order);
  res.json(order);
});

app.get('/orders/:id',(req,res)=>{
  const o=orders.find(x=>x.id===req.params.id);
  if(!o)return res.status(404).send();
  res.json(o);
});

app.listen(3002,()=>console.log('orders running'));
