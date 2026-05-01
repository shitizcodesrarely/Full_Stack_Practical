const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index2.html"));
});

app.get("/help",(req,res)=>{
    res.send("this is my home page");
})

app.get("/about",(req,res)=>{
    res.send("this is about us");
})


app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
