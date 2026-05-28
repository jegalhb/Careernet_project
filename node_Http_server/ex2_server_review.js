// server review

import http from 'node:http';
// server : 웹앱
// 서버로 요청이벤트가 오면 처리하는 콜백함수
const app =http.createServer((req,res)=>{
    res.end("반갑");
})

app.listen(3001,()=>{
    console.log("http://localhost:3001"+"서버 정상 시작")
});

