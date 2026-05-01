const express=require("express");
const app= express();

app.get("/",(req,res)=>{
    res.send("Hello World");
})
//node --watch 
app.get("/hello",(req,res)=>{
    res.json({"message":"hello world"});
})
app.get("/user/:id",(req,res)=>{
    const id=req.params.id;
    res.json({"userId":id}); 
})
app.get("/search",(req,res)=>{
    const name = req.query.name;
    res.json({"Your name":name});
})
app.listen(3000);