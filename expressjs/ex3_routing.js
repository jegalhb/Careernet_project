// 미들웨어를 이용해서 라우터 분리
import express from 'express';
import router from "./ex3_userRouter.js"
import userRouter from "./ex3_userRouter.js"
//export default 는 이름 변경 가능!

const app = express();

app.get("/",(req,res)=>{
    res.send("user 라우팅 분리")
})
app.use("/users",userRouter)
app.listen(8787,()=>{
    console.log("http://localhost:8787")
})