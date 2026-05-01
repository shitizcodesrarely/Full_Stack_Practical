const fs = require("fs");
fs.readFile("file3.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err);
        err.message;
        return;
    }
    console.log(data);
})