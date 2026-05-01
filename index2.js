const fs = require("fs");
fs.readFile("file2.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err);
        err.message;
        return;
    }
    console.log(data);
})