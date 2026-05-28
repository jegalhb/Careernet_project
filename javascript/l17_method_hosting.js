console.log(a);
//console.log(l)
var a = 10; // a가 선언되기 전에 전역에 생성 => 호잇스팅
let l = 20;
console.log("절차형언어 : 코드가 순서대로 실행되는 언어")

function sum(a,b,c){
    return a+b+c;
}
function sum(a,b,c){ //마지막 선언한 함수만이 남는다
    return a+b;
}
console.log("=========정상적인 절차형 언어!=========")
console.log(sum(11,22,33))
ㅣ