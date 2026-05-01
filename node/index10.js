const http=require("http");
const url =require("url");


const myURL="http://localhost:3000/product?id=10&name=macbook";

const parseURL=url.parse(myURL,true);
console.log(parseURL);
