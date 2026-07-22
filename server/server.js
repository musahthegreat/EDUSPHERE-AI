const express=require('express');
const app=express();
app.use(express.json());
app.get('/',(req,res)=>res.json({application:'EduSphere AI',status:'Running'}));
app.listen(3000,()=>console.log('Server Started'));
