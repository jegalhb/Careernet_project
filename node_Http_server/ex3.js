// ex_server
import http from 'http';
import fs from "node:fs/promises"

const server = http.createServer(async (req, res) =>{
    let url = new URL(req.url,"http://localhost:4000")
    console.log(url)
    // res.end("<h1>요청~</h1>")
    // res.setHeader('Content-Type', 'text/html; charset=utf-8')
    if (url.pathname ==="/"){
        const html= await fs.readFile("./ex3_index.html");
        res.end(html);
    }else if(url.pathname ==="/sum.do"){
        let a = url.searchParams.get("a");
        let b = url.searchParams.get("b");
        a=Number(a);
        b=Number(b);
        res.end(`<h1>a+b=${a+b}</h1>`)
    }else if (url.pathname ==="/users"){
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        const users = [{name : "경민"},{name : "코딩"}];
        res.end(JSON.stringify(users));
    }else{
        res.statusCode = 404;
        res.end("404 not found");
        }
    })


server.listen(4000,()=>{
    console.log("http://127.0.0.1:4000","server 시작")
});