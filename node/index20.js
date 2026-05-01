const express = require("express");
const app = express();

app.use((req,res,next)=>{
    console.log(`requested URl: ${req.url}`);
    console.log("this middleware will run for every request");
    next();
});

app.use((req,res,next)=>{

})
app.use("/admin/dashboard",(req,res)=>{
    res.send(`this is some dashboard`);
})