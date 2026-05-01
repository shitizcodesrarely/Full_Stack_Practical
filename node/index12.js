const http=require("http");

const server=http.createServer((req,res)=>{
    console.log("request recieved");
    console.log("Method"+req.method);
    

})