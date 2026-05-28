//express 미들웨어 : 요청전에 실행 () java filter , interceptor
import express from 'express';
const app = express(); // 켜야함
app.use(express.urlencoded({extended:true})); //post로 전달된 요청헤더 본문의 쿼리 스트링을 처리

// post로 전달된 요청헤더 본문의 쿼리 스트링 처리
app.use((req,res,next)=>{ // use== 미들웨어
    //자동로그인,검사
    console.log("첫번째 use호출");
    next();
})
app.use((req,res,next)=>{ // use== 미들웨어
    //자동로그인,검사
    console.log("둘번째 use호출");
    next();
})
app.get("/",(req,res)=>{
    let path = process.cwd()+"/expressjs/public/index.html"
    res.sendFile(path)});

//액션페이지== 회원가입과 같은 처리하는 페이지를 의미
// 액션페이지는 처리만 하고 응답은 다른페이지로 위임(302 redirect)
app.post("/signup",(req,res)=>{
    console.log(req.query) // url의 쿼리스트링
    console.log(req.body) // 요청헤더의 본문
    console.log(req.body.userName+"회원가입성공");
    res.redirect("/"); // status 302번
})

app.get("/err",(req,res)=>{
    throw new Error("강제 에러 발생")
    res.send("error page")
})
app.use((err,req,res,next)=>{ // 에러를 처리하는 미들웨어
    console.log("에러 미들웨어",err);
    res.status(500).send("error page 500!")
})
app.use((req,res)=>{ // 마지막 use 는 찾는 페이지가 없을 때 호출
    //404일때 호출
    res.status(404).send("Custom not found 404");
    res.status(404).sendFile(process.cwd()+"/expressjs/public/404.html");
})
app.listen(7979,(req,res)=>{
    console.log("http://localhost:7979")
})