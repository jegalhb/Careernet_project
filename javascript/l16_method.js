

function sum(a,b,c){
    return a+b+c;
}

console.log(sum(10,20,30));

console.log("=======함수는 호출해야 실행된다!!========")
function multi(a,b,c,d){
    let result = a*b*c*d;
    console.log("a*b*c+d = ",result,"입니당")
}
multi();

console.log("=================")
multi(1,2,3,4);
multi("전달인자가 한개 없을 때 :",2,3,4);
multi("undefined상태를 곱햇을때 :",undefined,2,3,4);
multi("전달인자에 null이 있을 때 :",null,2,3,4);
multi("전달인자에 문자열 string이 있을 때 :","13","12","11","10");
multi("숫자가 아닌것을 전달인자로 받을 때:","13","12","11","십");

function multi(a,b,c){
    let result = a*b*c;
    console.log(result)
}

console.log("=========동일한 이름의 함수는 새로운 함수로 바뀐다!=========")
multi(1,2,3);
multi(1,2,3,4);
console.log("===========함수는 같은 이름의 함수가 오직 한개가 존재하고 실행 컨택스트에 의해============")
console.log("===========자바 스크립트 실행 전 전역에 우선 선언되기 때문에 마지막에 선언된 함수로 바뀐다!============")

console.log("-----------------------------------------------------------------------------")

console.log("==========매개변수의 기본값=============")
function sum2(a,b,c=0,d=0){
    let result = a+b+c+d;
    console.log(result)
}
sum2(10,20,30,40);
sum2(10,20,30);
sum2(10,20);


console.log("===========매개변수를 배열로 받기(스프레드 문법,매개변수의 길이 제한이 사라짐================")
function sum3(a,b,...args){
    console.log(args)
}
sum3();
sum3(1,2,3);
sum3(1,2,3,4,5,6);
const arr = [10,20,30]
arr.splice(1,2,21,22,23,245)
console.log(arr)
