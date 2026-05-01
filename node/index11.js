const http=require("http");
const url=require("url");

const myURL="http://localhost:3000/product?id=10&name=macbook";

const parseUrl=url.parse(myURL,true);

const server=http.createServer