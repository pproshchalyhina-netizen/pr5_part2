
const express=require('express');
const app=express();
app.use(express.json());
let products=[];

app.get('/health',(req,res)=>res.json({status:'ok'}));

app.get('/products',(req,res)=>res.json(products));
app.post('/products',(req,res)=>{
  const p={id:Date.now().toString(),...req.body};
  products.push(p);
  res.json(p);
});

app.get('/products/:id',(req,res)=>{
  const p=products.find(x=>x.id===req.params.id);
  if(!p)return res.status(404).send();
  res.json(p);
});

app.post('/products/:id/reserve',(req,res)=>res.json({ok:true}));

app.listen(3001,()=>console.log('catalog running'));
