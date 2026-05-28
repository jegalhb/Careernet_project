// function log(msg){
//     console.log(window===undefined)
//     console.log(!global) // nodejs 에서 사용되는 전역
    // if (global){
    //     console.log(msg)
    // }else {
    //     alert(msg)
    // }
// }
// console.log(log)
// log("안녕~~")
let age = 27;
// 성인 버스요금 내놔 , 아니면 ㄴㄴ
if (age>=19){
    console.log(age+"살이시네요 요금:150")
}else if (age<=12){
    console.log(age+"살이네요 요금:550")
}else if (age<=18){
    console.log(age+"살이네요 요금:900")
}else {
    console.log("무료에오")
}
console.log("======무식방법======")

// function checkBus(age){
//
//     if(isNaN(age)){
//         console.log("나이는 수(0~130)까지만 입력해줘요")
//         return; // 함수는return하면 종료
//     }
//     if (age <6 || age>64){
//         console.log("요금 무료에오")
//     }else if (age<=12){
//         console.log(age+"살이네요 어린이 요금:550")
//     }else if (age<=18){
//         console.log(age+"살이네요 청소년 요금:900")
//     }else{
//         console.log(age+"살이네요 성인 요금 :1500")
//     }
// }
checkBus("15")
