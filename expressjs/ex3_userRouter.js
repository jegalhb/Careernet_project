import express from 'express';
const router = express.Router();

//"users/"
router.get("/",(req,res)=>{
    res.send("users HOME")
});
//.........

export default router;
// router를 모듈로써 사용하겠다