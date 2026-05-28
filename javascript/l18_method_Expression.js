console.log("=========함수의 호이스팅을 막는 함수표현식==================")

console.log(multy(11,22))
//console.log(sum()) // 오류발생
console.log("일반적인 함수 표현식")
function multy(a,b){ // 일반적 함수 표현식
    return a*b;
}

console.log("--------------------------------------------")


console.log("이름 없는 함수는 호이스팅을 하지않는다!!(선언된 그자리에서 생성됨)")
console.log("======함수표현식 : 이름없는 함수를 변수가 참조해서 이름을 만들어줌=======")
let sum = function (a,b){ // 함수 표현식
    console.log("매개변수가 2개인 sum")
    return a+b;
}
console.log(sum(11,22))
console.log("--------------------------------------------")
sum = function (a,b,c,d){
    console.log("매개변수가 4개인 sum")
    return a+b+c+d;
}
console.log(sum(11,22,33,44))
console.log("--------------------------------------------")
//js 스크립트,인터프리터언어로 코드를 컴퓨터가 읽기 좋게 컴파일 하지 않고 실행
//java는 문자열인 코드를 컴파일(class) 하고 나중에 컴파일 된 것을 실행함

sum=(a,b,c)=>{return a+b+c}// 화살표함수!
sum=(a,b,c)=>a+b+c; // 화살표함수 리턴 생략 ㄸ
console.log(sum(111,222,333))

let print=(str,str2)=>{
    console.log(str,str2)
}
print("안녕~","하셔요")