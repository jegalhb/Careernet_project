//REST API
// URL , method로 동적리소스(라우터)의 목적을 표현 또는 설계한다.
// put / user : 수정
// post / user : 등록
// get / user : 조회
// get / user?page=2 : 조회
// get /123/ user : 상세 조회 파라미터를 url에 포함시킨다.
// delete / user : 삭제

// patch put delete 는 비동기 통신에서만 가능하다.
// /123/user : 파라미터의  URL를 포함하는 것을 서버가 지원
import express from 'express';
import userRouter from "./ex4_userRouter.js";
const app = express();
app.use(express.urlencoded({extended:true}));




app.get("/",(req,res)=>{
    res.sendFile("/expressjs/public/ex4_index.html",{root:process.cwd()})
})

app.use("/user",userRouter,()=>{

})
app.get("/:id/user",(req,res)=>{
    let id = req.params.id;
    // console.log(!/^d$/.test(id)) regex or 정규표현식
    if (isNaN(id)){
        res.status(400).send("<h1>잘못된 요청입니다 </h1>")
        const err = new Error("잘못된 요청 400")
        err.status = 400;
        throw err;
    }
    res.send(`<h1>/123/user 페이지 id=${id}</h1>`)
})




app.listen(8989,()=>{
    console.log("http://localhost:8989")
    }
)