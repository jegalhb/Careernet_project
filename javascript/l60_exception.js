// exception == error 오류에오

// try catch : 예외를 잡아내는 문법
"use strict"

let result = 10 / 0;
console.log(result); // Infinity

try {
    a=20; // 엄격모드에서 선언없이 변수를 생성하는 것은 오류
}catch (e){
    console.log("오류오유오류",e.message)
}

console.log("안녕")

let jsonStr = "{\"key\":\"value\`:13}";
try {
    const obj = JSON.parse(jsonStr);
    console.log(obj)

}catch (e){
    console.log(e.message)
}
console.log("에옹")

// 수로 파싱할 때 생기는 오류 -> NaN
let str = "삼십삼"
let n = Number(str);
console.log(n)
console.log("13"-1)
console.log("13">1)
console.log("13">=1)
console.log("13"==1)
console.log("13"===1)
console.log("13"+13)

function valid(str){
    console.log(
        Boolean(null),
        Boolean(undefined),
        Boolean(0),
        Boolean(""),
    )
    if (!str){

    }
}
