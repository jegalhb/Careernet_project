// express App!
import express from 'express';
const app = express();

app.get("/",(req,res)=>{
    // req.send("Hello expressjs")
    res.sendFile(process.cwd()+"/expressjs/public/index.html")
});

app.get("/users",(req,res)=>{
    res.send("users")
    }
)
app.get("/multi",(req,res)=>{
    console.log(req.query)
    let a = req.query.a;

    let b = req.query.b;
    let c = req.query.c;
    res.send(`a*b*c=${a*b*c}`)
})

app.listen(7878,()=>{
    console.log()
});
console.log("http://localhost:7878")
