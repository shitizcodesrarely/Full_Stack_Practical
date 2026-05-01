const express = require("express");

const app = express();

app.get('/Home',(req,res)=>{
    res.send(`this is the home page`);
});

app.get('/About',(req,res)=>{
    res.send(`this is the About me`);
});

app.get('/Help',(req,res)=>{
    res.send(`I will help you here`);
});

app.post('/Home',(req,res)=>{
    res.send(`this is the home page request response`);
});

app.post('/About',(req,res)=>{
    res.send(`this is the about you lil nigga`);
});

app.post('/Help',(req,res)=>{
    res.send(`this is the Help You won't get`);
});

app.listen(3000,()=>{
    console.log(`server is running at http://localhost:3000`);
});

